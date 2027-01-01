import{R as r}from"./iframe-BJZhRsyv.js";import{R as c}from"./zIndexSlice-C36yjPLH.js";import{C as d}from"./ComposedChart-CUFnkTcr.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-LaeTHA4C.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BdQysUw-.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CVlviJTJ.js";import"./index-B2VYQxGA.js";import"./index-DUgek9zJ.js";import"./RechartsWrapper-BfO54eN0.js";import"./axisSelectors-CJ9ekwVw.js";import"./viewport-D0uYmcel.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-D_rHVzk7.js";import"./index-CmWgBNAu.js";import"./renderedTicksSlice-D-CVZSFd.js";import"./index-CS5MT2bH.js";import"./fillDefinitions-Bd9iCntV.js";import"./CartesianChart-BjBr9hQD.js";import"./chartDataContext-DMvCyWgw.js";import"./CategoricalChart-DahoFsJL.js";import"./once-Cymp7K-m.js";import"./Layer-CjPbiK0t.js";import"./dataEntryStyles-B7murptv.js";import"./Label-CrIJNSNW.js";import"./Text-BxdeqI6U.js";import"./ZIndexLayer-CkUF7nW3.js";import"./ActivePoints-E5iKfVPa.js";import"./Dot-wYYtqTU_.js";import"./types-DsUcbWsm.js";import"./Symbols-Bdt7pA3g.js";import"./symbol-vRnFI3FC.js";import"./path-BBMZd4YL.js";import"./activeStyles-CXQDFgPL.js";import"./useAnimationId-CY4FKmMP.js";import"./SetGraphicalItem-B4qtj8f1.js";import"./useIsDotOffScreen-CtsanVZj.js";import"./zoomAnimationRegistry-a6o5zbrv.js";import"./ActiveShapeUtils-CD0ahvdE.js";import"./Curve-BBOoFadH.js";import"./step-6TQ9rSno.js";import"./useEffectiveDataKey-B0AzYyqH.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(p=(a=t.parameters)==null?void 0:a.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,st as __namedExportsOrder,pt as default};
