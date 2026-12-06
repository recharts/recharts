import{R as t}from"./iframe-BV3uPq3Z.js";import{x as a}from"./RechartsWrapper-DdufEpzM.js";import{R as p}from"./zIndexSlice-DOGfxn9T.js";import{C as n}from"./ComposedChart-D6pAJoYh.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-D8HCoTzk.js";import{X as l}from"./XAxis-LupphGzb.js";import{Y as h}from"./YAxis-4L4OejKu.js";import{L as c}from"./Legend-CtQVFPxh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-1RM_cW0V.js";import"./get-cmkoey9f.js";import"./axisSelectors-BlaCygCG.js";import"./redux-toolkit.esm-NLEvpZ5x.js";import"./index-Ch6ycLiO.js";import"./index-fewoIw0k.js";import"./polarAxisSelectors-DCU15e9B.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BrHYtsGv.js";import"./index-D6OiTUF4.js";import"./index-BR_xgLs4.js";import"./renderedTicksSlice-DPJscTdZ.js";import"./index-q-WPP4U6.js";import"./fillDefinitions-DM11dGE_.js";import"./CartesianChart-DvW27bXR.js";import"./chartDataContext-DwguIrad.js";import"./CategoricalChart-BF4nUuRe.js";import"./getRadiusAndStrokeWidthFromDot-CavP3Uii.js";import"./Layer-v8FGsGER.js";import"./Curve-BU66ntO1.js";import"./types-NsiM-6Or.js";import"./step-DE_Gk9il.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BWn6OreW.js";import"./dataEntryStyles-BqnDYU2f.js";import"./Label-Bcq65vzu.js";import"./Text-CYeMfyDS.js";import"./ZIndexLayer-D6SPdl2O.js";import"./ActivePoints-QL5PLtHp.js";import"./Dot-CvBtiTF2.js";import"./activeStyles-BvqS5Nop.js";import"./useAnimationId-fyBAxvoZ.js";import"./Symbols-3xEX52FK.js";import"./symbol-DDfQQwEI.js";import"./ErrorBarContext-CooD7JqB.js";import"./SetGraphicalItem-brin6YPv.js";import"./ActiveShapeUtils-rQVSMS5d.js";import"./useEffectiveDataKey-CL8f3Iug.js";import"./CartesianAxis-BfZbT-m9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-BsJggR4O.js";import"./uniqBy-scdDexh5.js";import"./iteratee-DVFN373N.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
