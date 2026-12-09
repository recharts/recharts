import{R as r}from"./iframe-BMava3DE.js";import{R as c}from"./zIndexSlice-CApKp078.js";import{C as d}from"./ComposedChart-2xQgA60a.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-YKtMbxtJ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-4fyMmEhK.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BKApAzqy.js";import"./index-Dosbcytq.js";import"./index-ZmR1rOs6.js";import"./RechartsWrapper-Dmivv9eX.js";import"./axisSelectors-pTfBsWlI.js";import"./polarAxisSelectors-CkkTN-Em.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Gpgm8KG0.js";import"./index-COTgvlHN.js";import"./renderedTicksSlice-DzORy50D.js";import"./index-BZeoE-2F.js";import"./fillDefinitions-CiSF6uK4.js";import"./CartesianChart-Cl8Etp44.js";import"./chartDataContext-BozKVY4l.js";import"./CategoricalChart-nUPLIK49.js";import"./getRadiusAndStrokeWidthFromDot-CfbOXwsp.js";import"./Layer-DmWs44o6.js";import"./dataEntryStyles-00TcN170.js";import"./Label-CpRH5H92.js";import"./Text-bnbASbOY.js";import"./ZIndexLayer-7_ZkvGgu.js";import"./ActivePoints-CU7Pas-1.js";import"./Dot-DLxVRd_l.js";import"./types-6Q69U2CS.js";import"./activeStyles-CvGFeNc-.js";import"./useAnimationId-DSBBnBTb.js";import"./Symbols-DxQx_7BC.js";import"./symbol-D59aXtWK.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BCUwGc3b.js";import"./ActiveShapeUtils-DWsyoTGP.js";import"./Curve-CPLHqkPW.js";import"./step-BOm4Z1hj.js";import"./useEffectiveDataKey-CVrdhLZG.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <Area dataKey="y" isAnimationActive={false} label={renderLabel} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,mt as __namedExportsOrder,at as default};
