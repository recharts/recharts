import{R as t}from"./iframe-BYw1vQXE.js";import{R as p}from"./zIndexSlice-BiuY3UCH.js";import{C as m}from"./ComposedChart-CKipoRNP.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-BX21Zf-Q.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C2Iii6Xr.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-uo27zjqU.js";import"./index-DPRN1u_1.js";import"./index-DDqXG5RE.js";import"./RechartsWrapper-CBQAwB35.js";import"./axisSelectors-YWnrHoUe.js";import"./polarAxisSelectors-B9oF3Mov.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CwzVd2il.js";import"./index-BVT4pf0j.js";import"./index-C0OyPTz2.js";import"./renderedTicksSlice-DbQlfvxb.js";import"./index-BZxXaJzV.js";import"./fillDefinitions-C-EPq_FB.js";import"./CartesianChart-DDMlKWLO.js";import"./chartDataContext-B-Ycm7Px.js";import"./CategoricalChart-BIDPcgSM.js";import"./getRadiusAndStrokeWidthFromDot-BQ0YjJ5K.js";import"./Layer-CYxANzaP.js";import"./dataEntryStyles-CuFbejt8.js";import"./Label-CaQT8rnQ.js";import"./Text-DNo-lGGk.js";import"./ZIndexLayer-C19kR_lf.js";import"./ActivePoints-CGChLvTM.js";import"./Dot-CI2LWbl8.js";import"./types--0kwafPt.js";import"./activeStyles-COisyOAW.js";import"./useAnimationId-Bx_BE1g1.js";import"./Symbols-CQAYP1ur.js";import"./symbol-D9IRPnlK.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CKRf7jAC.js";import"./ActiveShapeUtils-DPKHGza7.js";import"./Curve-BSF928yP.js";import"./step-BISYuuTh.js";import"./useZoomAwareAnimation-x35nlkqy.js";import"./useEffectiveDataKey-peqDNkXf.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
