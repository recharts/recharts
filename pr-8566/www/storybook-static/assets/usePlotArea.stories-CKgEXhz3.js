import{R as t}from"./iframe-DpOk1uds.js";import{x as a}from"./RechartsWrapper-Bg0lOnn9.js";import{R as p}from"./zIndexSlice-DfFZSuZ3.js";import{C as n}from"./ComposedChart-CzxibR_g.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-DgIehnkI.js";import{X as l}from"./XAxis-B4h1fUQb.js";import{Y as h}from"./YAxis-CHbjJZdP.js";import{L as c}from"./Legend-b_tn0uLJ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DPKLeAfk.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CwjGIVdp.js";import"./redux-toolkit.esm-DaKARlXo.js";import"./index-dchfph7W.js";import"./index-QJBFeUJA.js";import"./polarAxisSelectors-C3pXNYe3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D8uuI8CH.js";import"./index-Dh9UWSjL.js";import"./renderedTicksSlice-BCXgF-Xm.js";import"./index-CkqLOhor.js";import"./fillDefinitions-Cw_ce5HI.js";import"./CartesianChart-uevzGr_y.js";import"./chartDataContext-BZW64Ujk.js";import"./CategoricalChart-VUpH8vDm.js";import"./getRadiusAndStrokeWidthFromDot-REedQ_R5.js";import"./Layer-Bxtcgvwy.js";import"./Curve-T1eAvDsE.js";import"./types-DWibARJ5.js";import"./step-B4pZ8usb.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Dz-QwnEr.js";import"./dataEntryStyles-CCLQ4_ti.js";import"./Label-CFwP1wSj.js";import"./Text-CPk6yvrQ.js";import"./ZIndexLayer-C2x6ttZZ.js";import"./ActivePoints-BZ8kbjhg.js";import"./Dot-DenTnnrP.js";import"./activeStyles-DzrHxoPR.js";import"./Symbols-Cx-qYfjg.js";import"./symbol-CB4EnIrM.js";import"./ErrorBarContext-ByqWTpmf.js";import"./SetGraphicalItem-YYwGglj9.js";import"./ActiveShapeUtils-Bplg8ghV.js";import"./useEffectiveDataKey-lsKNUhT4.js";import"./CartesianAxis-DqFPhETo.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
