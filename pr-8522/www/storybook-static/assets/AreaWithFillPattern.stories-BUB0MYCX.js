import{R as t}from"./iframe-DRuz_5S9.js";import{R as p}from"./zIndexSlice-dPMxxS1t.js";import{C as m}from"./ComposedChart-BbSUf2Wa.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-Cm5l5qLd.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-xDAHL3jj.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-BkM-bOb2.js";import"./index-CxPkNwVz.js";import"./index-De1PvpIC.js";import"./RechartsWrapper-CvGkyvNe.js";import"./axisSelectors-Dt0NtEf0.js";import"./polarAxisSelectors-Bw8zJN1K.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BOEHTcbr.js";import"./index-CDtxZTSZ.js";import"./renderedTicksSlice-ChmoNzFm.js";import"./index-ctwz3gwJ.js";import"./fillDefinitions-CnuP0PEQ.js";import"./CartesianChart-D8N7E1XM.js";import"./chartDataContext-GsEvk2HS.js";import"./CategoricalChart-BlJx2F54.js";import"./getRadiusAndStrokeWidthFromDot-DnMJYhoh.js";import"./Layer-CYi9sFM7.js";import"./dataEntryStyles-9h_1dXgi.js";import"./Label-kDaP_Pfl.js";import"./Text-C8yi2szj.js";import"./ZIndexLayer-Dt-YqAKY.js";import"./ActivePoints-C7_LwjGO.js";import"./Dot-D03HGerh.js";import"./types-CajgEyaw.js";import"./activeStyles-H_14sjyL.js";import"./useAnimationId-BeMjifZq.js";import"./Symbols-TGSzKlhH.js";import"./symbol-CNG2ND4P.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BRB9m572.js";import"./ActiveShapeUtils-BLcCV2LG.js";import"./Curve-BuLzAeYd.js";import"./step-Bo2otsNG.js";import"./useZoomAwareAnimation-CWRrR48j.js";import"./useEffectiveDataKey-B7tFCXf_.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{e as FillPattern,rt as __namedExportsOrder,et as default};
