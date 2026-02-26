
interface Props {
    message: string;
    transitionPercentage: number;
    color: string | null;
    duration: number;
    slideIn: boolean;
}

export default function ToastComponent(props: Props ){
    return (
        <div className="toast-message-container">
            <div className="side-bar"></div>
            <div id="toast-message" className="toast-message">
                {/* Message to be added here */}
                { props.message }
            </div>
            {/* Static Styling */}
            <style jsx>{`
        .toast-message {
          flex:1;
          background-color: #fff;
          padding: 15px 10px;
          border-radius: 4px;
          font-family: 'Open Sans', sans-serif;
        }
        .side-bar{
          padding: 10px;
          border-radius: 4px;
        }
    `}</style>
            {/* Dynamic Styling */}
            <style jsx>{`
            @keyframes SlideInOut {
              0% {
                transform: translateY(0);
                opacity:1;
              }
              ${5}% {
                transform: translateY(-40px);
                opacity:1;
              }
              ${95}% {
                transform: translateY(-40px);
                opacity:1;
              }
              100% {
                transform: translateY(0px);
                opacity:1;
              }
            }
            .toast-message-container {
              color: ${ props.color || 'black' };
              max-width: 400px;
              background: ${ props.color || 'black' };
              box-shadow: 0 0 30px #0000001f;
              margin: 0 auto;
              border-radius: 4px;
              display: flex;
              animation: SlideInOut ${props.duration}s ease-in-out;
            }
      `}</style>
        </div>
    )
}