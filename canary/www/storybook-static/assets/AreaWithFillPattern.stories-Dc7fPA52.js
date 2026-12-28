import{R as t}from"./iframe-ClyQm9Hu.js";import{R as p}from"./zIndexSlice-DfMt2igK.js";import{C as m}from"./ComposedChart-h5XJDKgC.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-CGRLH_9B.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DqTDTo8A.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BDSKMnq2.js";import"./index-ByqZ55B0.js";import"./index-Bw5DXC3t.js";import"./RechartsWrapper-CVhhxEIN.js";import"./axisSelectors-C0NxymxZ.js";import"./viewport-Cp0ZMX8L.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-B9bcNGbV.js";import"./index-CXDEXI04.js";import"./renderedTicksSlice-BhSs45Tq.js";import"./index-BHm9qUTC.js";import"./fillDefinitions-gafHASAo.js";import"./CartesianChart-C3GQvk7t.js";import"./chartDataContext-y8d7QWeX.js";import"./CategoricalChart-CC4LMy0J.js";import"./once-Cymp7K-m.js";import"./Layer-D7GVbr9D.js";import"./dataEntryStyles-DUUF-nm_.js";import"./Label-D7MPh_ik.js";import"./Text-C5UDGpkm.js";import"./ZIndexLayer-D0kHSiPg.js";import"./ActivePoints-C4njEWkr.js";import"./Dot-yIDEaPPc.js";import"./types-ByTpv0Jb.js";import"./Symbols-CvgHV1LI.js";import"./symbol-DLI50iZF.js";import"./path-BBMZd4YL.js";import"./activeStyles-9-E35Z25.js";import"./useAnimationId-DaUvde8G.js";import"./SetGraphicalItem-hqFUDFlp.js";import"./useIsDotOffScreen-DpsdSj2f.js";import"./zoomAnimationRegistry-FGvZ-4oc.js";import"./ActiveShapeUtils-CN0HfzSN.js";import"./Curve-ByziDCal.js";import"./step-ZotAKcbz.js";import"./useEffectiveDataKey-Dz00ls3k.js";const rt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},it=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
