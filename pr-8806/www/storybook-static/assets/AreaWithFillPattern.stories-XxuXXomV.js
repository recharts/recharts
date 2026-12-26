import{R as t}from"./iframe-B5PIMhaO.js";import{R as p}from"./zIndexSlice-DG3QQYQ_.js";import{C as m}from"./ComposedChart-CWtZ5fuG.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-CGrHPFgx.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BvRQ5GC2.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DS0RrPre.js";import"./index-CluwFTu_.js";import"./index-D9TBnxl1.js";import"./RechartsWrapper-BRUF3hpR.js";import"./axisSelectors-DozcqWHe.js";import"./viewport-BWZ6fjbP.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-fSG8WKK1.js";import"./index-D836eFXJ.js";import"./renderedTicksSlice-cb_Ll5co.js";import"./index-Bal3-ZBs.js";import"./fillDefinitions-CY2ZwvAT.js";import"./CartesianChart-DLnkWsKM.js";import"./chartDataContext-BoV20NFA.js";import"./CategoricalChart-CGjmywrO.js";import"./once-Cymp7K-m.js";import"./Layer-Dknfundc.js";import"./dataEntryStyles-D58zXSBU.js";import"./Label-Bm1FeSNs.js";import"./Text-wqU9-XbC.js";import"./ZIndexLayer-CdIHwnAB.js";import"./ActivePoints-YqdHkuxm.js";import"./Dot-qB1pTEEq.js";import"./types-DqPeCamK.js";import"./Symbols-CYtRCA8H.js";import"./symbol-DdX7htoy.js";import"./path-BBMZd4YL.js";import"./activeStyles-DuFeQuBE.js";import"./useAnimationId-ZKpYxT6V.js";import"./SetGraphicalItem-BCQO-gqK.js";import"./useIsDotOffScreen-CNxrPdT1.js";import"./zoomAnimationRegistry-krozGg96.js";import"./ActiveShapeUtils-Bs8b6uGf.js";import"./Curve-Cxdrmgji.js";import"./step-D7sij32V.js";import"./useEffectiveDataKey-qinnSO25.js";const rt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},it=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <defs>
            <pattern id="left" width="12" height="4" patternUnits="userSpaceOnUse">
              <rect width="4" height="4" fill="#8884d8" />
            </pattern>
            <pattern id="right" width="8" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="4" height="4" fill="#82ca9d" />
            </pattern>
          </defs>
          <Area type="monotone" dataKey="x" stroke="#8884d8" fillOpacity={1} fill="url(#left)" />
          <Area type="monotone" dataKey="y" stroke="#82ca9d" fillOpacity={1} fill="url(#right)" />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{e as FillPattern,it as __namedExportsOrder,rt as default};
