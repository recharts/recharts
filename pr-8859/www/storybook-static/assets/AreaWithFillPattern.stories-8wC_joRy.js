import{R as t}from"./iframe-ByZRKe2t.js";import{R as p}from"./zIndexSlice-BI763qeY.js";import{C as m}from"./ComposedChart-DTkveEUl.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-DJCFKwJ3.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DzJe5H0G.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BonSsmvG.js";import"./index-CVpX0tUM.js";import"./index-DnUNRZTF.js";import"./RechartsWrapper-C_LVT2Dw.js";import"./axisSelectors-_X81CmoR.js";import"./viewport-ZEgbgYoS.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CvQmq-62.js";import"./index-DMqk9Ude.js";import"./renderedTicksSlice-BlRDP4sW.js";import"./index-CtKVFtXY.js";import"./fillDefinitions-PBnQ_QdS.js";import"./CartesianChart-CuWjXuhH.js";import"./chartDataContext-Cu69_zy9.js";import"./CategoricalChart-DO7Anvfd.js";import"./once-Cymp7K-m.js";import"./Layer-BvF49DIU.js";import"./dataEntryStyles-pDBEJZNW.js";import"./Label-slJTpkZW.js";import"./Text-BZRbid5O.js";import"./ZIndexLayer-Cr1cPCjx.js";import"./ActivePoints-C8cIWNiS.js";import"./Dot-CT3b2GAO.js";import"./types-KOVht2dx.js";import"./Symbols-HOdev2to.js";import"./symbol-DGb7d8nr.js";import"./path-BBMZd4YL.js";import"./activeStyles-CxywsuGm.js";import"./useAnimationId-U8vWybuk.js";import"./SetGraphicalItem-DAZGnv-c.js";import"./useIsDotOffScreen-DS_0dLJ4.js";import"./zoomAnimationRegistry-Jfqeb_9O.js";import"./ActiveShapeUtils-DCDWshdd.js";import"./Curve-271_bd5_.js";import"./step-ejeYM7Wn.js";import"./useEffectiveDataKey-BC966VES.js";const rt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},it=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
