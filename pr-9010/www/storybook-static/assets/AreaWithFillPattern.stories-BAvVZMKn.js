import{R as t}from"./iframe-DOFXBUHC.js";import{R as p}from"./zIndexSlice-CRbPziY0.js";import{C as m}from"./ComposedChart-FRJKyxz0.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-CnvIbg7l.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C6UvMeQz.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C7KX7jYx.js";import"./index-BW89aQyO.js";import"./index-D5_-e1Oz.js";import"./RechartsWrapper-C3hf4TPu.js";import"./axisSelectors-Qg4Mp-0P.js";import"./viewport-DXhPeylc.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Bj70pP2N.js";import"./index-BSg0n_5S.js";import"./renderedTicksSlice-0rA5DK-n.js";import"./index-BNjXr2vn.js";import"./fillDefinitions-DtBPar-K.js";import"./CartesianChart-C5_HzZiC.js";import"./chartDataContext-xqTdmFEK.js";import"./CategoricalChart-CTgFpcTU.js";import"./once-Cymp7K-m.js";import"./Layer-CWz3nSCI.js";import"./dataEntryStyles-B2aTvo1A.js";import"./Label-Baf5i-rt.js";import"./Text-BwBxeqXo.js";import"./ZIndexLayer-DHoUqX5-.js";import"./ActivePoints-CyFDICuS.js";import"./Dot-Bw0j5Usk.js";import"./types-ByodU_vx.js";import"./Symbols-C8KMTkE2.js";import"./symbol-RmSAtndt.js";import"./path-BBMZd4YL.js";import"./activeStyles-DpOhk2Cj.js";import"./useAnimationId-bDF2df1P.js";import"./SetGraphicalItem-DC1lCmSE.js";import"./useIsDotOffScreen-C8ratADd.js";import"./zoomAnimationRegistry-C6rfwx3T.js";import"./ActiveShapeUtils-aK8Q3Fth.js";import"./Curve-DrtDPutl.js";import"./step-CmhrrOkn.js";import"./useEffectiveDataKey-pxhFCUx2.js";const rt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},it=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
