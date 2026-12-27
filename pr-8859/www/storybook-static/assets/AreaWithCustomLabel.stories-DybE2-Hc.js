import{R as r}from"./iframe-ByZRKe2t.js";import{R as c}from"./zIndexSlice-BI763qeY.js";import{C as d}from"./ComposedChart-DTkveEUl.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DJCFKwJ3.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DzJe5H0G.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BonSsmvG.js";import"./index-CVpX0tUM.js";import"./index-DnUNRZTF.js";import"./RechartsWrapper-C_LVT2Dw.js";import"./axisSelectors-_X81CmoR.js";import"./viewport-ZEgbgYoS.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CvQmq-62.js";import"./index-DMqk9Ude.js";import"./renderedTicksSlice-BlRDP4sW.js";import"./index-CtKVFtXY.js";import"./fillDefinitions-PBnQ_QdS.js";import"./CartesianChart-CuWjXuhH.js";import"./chartDataContext-Cu69_zy9.js";import"./CategoricalChart-DO7Anvfd.js";import"./once-Cymp7K-m.js";import"./Layer-BvF49DIU.js";import"./dataEntryStyles-pDBEJZNW.js";import"./Label-slJTpkZW.js";import"./Text-BZRbid5O.js";import"./ZIndexLayer-Cr1cPCjx.js";import"./ActivePoints-C8cIWNiS.js";import"./Dot-CT3b2GAO.js";import"./types-KOVht2dx.js";import"./Symbols-HOdev2to.js";import"./symbol-DGb7d8nr.js";import"./path-BBMZd4YL.js";import"./activeStyles-CxywsuGm.js";import"./useAnimationId-U8vWybuk.js";import"./SetGraphicalItem-DAZGnv-c.js";import"./useIsDotOffScreen-DS_0dLJ4.js";import"./zoomAnimationRegistry-Jfqeb_9O.js";import"./ActiveShapeUtils-DCDWshdd.js";import"./Curve-271_bd5_.js";import"./step-ejeYM7Wn.js";import"./useEffectiveDataKey-BC966VES.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
