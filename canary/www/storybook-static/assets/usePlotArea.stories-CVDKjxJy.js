import{R as t}from"./iframe-DxueFOGf.js";import{x as a}from"./RechartsWrapper-C0AqXh33.js";import{R as p}from"./zIndexSlice-Cc4PJ5PC.js";import{C as n}from"./ComposedChart-DPNOStYJ.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-Dli0rYqW.js";import{X as l}from"./XAxis-BeYUpTIk.js";import{Y as h}from"./YAxis-CynHH8rn.js";import{L as c}from"./Legend-E5hJPeHf.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-dGTS_NM8.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BfqgbZix.js";import"./redux-toolkit.esm-B3vjW9_r.js";import"./index-BhOW4VvA.js";import"./index-DwtifDJV.js";import"./polarAxisSelectors-D4n0Qded.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-dDUsBNMm.js";import"./index-CwVGQ3OD.js";import"./renderedTicksSlice-Buzp1Ywv.js";import"./index-Zwpjsjb3.js";import"./fillDefinitions-qX0j1OWM.js";import"./CartesianChart-DB7WY-Tf.js";import"./chartDataContext-w8EGld68.js";import"./CategoricalChart-M7bVg0ey.js";import"./getRadiusAndStrokeWidthFromDot-Cc2OFww3.js";import"./Layer-BMeBsdHd.js";import"./Curve-BZoMxkIa.js";import"./types-8zdsZkSA.js";import"./step-CnV8SYzy.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DS28wYtT.js";import"./dataEntryStyles-BwQmeYJb.js";import"./Label-Cur1ZNyz.js";import"./Text-CuCkdQbw.js";import"./ZIndexLayer-E_NshR2F.js";import"./ActivePoints-DU8neU_-.js";import"./Dot-Dk2xv7zP.js";import"./activeStyles-C-rP0oA5.js";import"./Symbols-D_-_WP7E.js";import"./symbol-C9C84BGk.js";import"./ErrorBarContext-08N6Cu9c.js";import"./SetGraphicalItem-CZLa_QK8.js";import"./ActiveShapeUtils-817KIXNs.js";import"./useEffectiveDataKey-UoSNt5Vy.js";import"./CartesianAxis-DG5AnAAx.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,ct as __namedExportsOrder,ht as default};
