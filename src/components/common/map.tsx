export default function GoogleMap() {
    const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3579.7425898030856!2d78.15956397509862!3d26.20505059014375!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3976c562313cb761%3A0xcbb93a326d3624e!2sNothing%20cafe!5e0!3m2!1sen!2sin!4v1795504439059!5m2!1sen!2sin"
    return <>
      
            <iframe src={mapUrl} width="100%"  height="450" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin"></iframe>
        
    </>
}