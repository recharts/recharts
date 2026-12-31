import{R as t}from"./iframe-BEdxeNR1.js";import{R as p}from"./zIndexSlice-DDBiKURv.js";import{C as m}from"./ComposedChart-CbSfXqFa.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-BPxuWvZ-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BrVt4X75.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-D5pCEbRs.js";import"./index-M06gAv5l.js";import"./index-DpFcUOED.js";import"./RechartsWrapper-DR57Yk_3.js";import"./axisSelectors-Ci9sTi73.js";import"./viewport-DqPyAe7s.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-oAbr_vBu.js";import"./index-SRuVGOI3.js";import"./renderedTicksSlice-BA0vKjuw.js";import"./index-DQdpgzOH.js";import"./fillDefinitions-CWfDHveR.js";import"./CartesianChart-BdEAOGBW.js";import"./chartDataContext-Ce7je4LC.js";import"./CategoricalChart-B2vMotsb.js";import"./once-Cymp7K-m.js";import"./Layer-D5dMoPtW.js";import"./dataEntryStyles-CIdvnNu_.js";import"./Label-xLdHe4lB.js";import"./Text-CySIQFSI.js";import"./ZIndexLayer-D5lpyzTQ.js";import"./ActivePoints-DfOgw5VZ.js";import"./Dot-De6QmpoJ.js";import"./types-B8fVb1M9.js";import"./Symbols-0a7M70NZ.js";import"./symbol-Ctk7xwyJ.js";import"./path-BBMZd4YL.js";import"./activeStyles-D7tzppYN.js";import"./useAnimationId-DEI1ZO7S.js";import"./SetGraphicalItem-CIKMZn6-.js";import"./useIsDotOffScreen-Dvqy5dX2.js";import"./zoomAnimationRegistry-D5UhrL8B.js";import"./ActiveShapeUtils-CyploL3g.js";import"./Curve-BHWTN6F7.js";import"./step-DnYL7yKj.js";import"./useEffectiveDataKey-Bg29oSM3.js";const rt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},it=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
