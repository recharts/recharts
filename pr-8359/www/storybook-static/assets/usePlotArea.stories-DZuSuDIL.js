import{R as t}from"./iframe-BYw1vQXE.js";import{z as a}from"./RechartsWrapper-CBQAwB35.js";import{R as p}from"./zIndexSlice-BiuY3UCH.js";import{C as n}from"./ComposedChart-CKipoRNP.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CGtS-KQK.js";import{X as l}from"./XAxis-DvaNBfvP.js";import{Y as h}from"./YAxis-Bh1-84hh.js";import{L as c}from"./Legend-DKf4yICa.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C2Iii6Xr.js";import"./get-CjriyByo.js";import"./axisSelectors-YWnrHoUe.js";import"./redux-toolkit.esm-uo27zjqU.js";import"./index-DPRN1u_1.js";import"./index-DDqXG5RE.js";import"./polarAxisSelectors-B9oF3Mov.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CwzVd2il.js";import"./index-BVT4pf0j.js";import"./index-C0OyPTz2.js";import"./renderedTicksSlice-DbQlfvxb.js";import"./index-BZxXaJzV.js";import"./fillDefinitions-C-EPq_FB.js";import"./CartesianChart-DDMlKWLO.js";import"./chartDataContext-B-Ycm7Px.js";import"./CategoricalChart-BIDPcgSM.js";import"./getRadiusAndStrokeWidthFromDot-BQ0YjJ5K.js";import"./Layer-CYxANzaP.js";import"./Curve-BSF928yP.js";import"./types--0kwafPt.js";import"./step-BISYuuTh.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-x35nlkqy.js";import"./dataEntryStyles-CuFbejt8.js";import"./Label-CaQT8rnQ.js";import"./Text-DNo-lGGk.js";import"./ZIndexLayer-C19kR_lf.js";import"./ActivePoints-CGChLvTM.js";import"./Dot-CI2LWbl8.js";import"./activeStyles-COisyOAW.js";import"./useAnimationId-Bx_BE1g1.js";import"./Symbols-CQAYP1ur.js";import"./symbol-D9IRPnlK.js";import"./ErrorBarContext-iBXzlKYg.js";import"./SetGraphicalItem-CKRf7jAC.js";import"./ActiveShapeUtils-DPKHGza7.js";import"./useEffectiveDataKey-peqDNkXf.js";import"./CartesianAxis-CeaxSTqW.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-CIteND0-.js";import"./uniqBy-DcQps1l7.js";import"./iteratee-ODMOedLN.js";import"./isArguments-yB-y1yaH.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'usePlotAreaExample',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin} style={args.style}>
          <Line dataKey="pv" />
          <XAxis dataKey="name" />
          <YAxis />
          <Legend />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: {
    width: '100%',
    height: 400,
    margin: {
      top: 30,
      right: 170,
      bottom: 30,
      left: 120
    },
    style: {
      border: '1px solid #ccc'
    }
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,At as __namedExportsOrder,ut as default};
