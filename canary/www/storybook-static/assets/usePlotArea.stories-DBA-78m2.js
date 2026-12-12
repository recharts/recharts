import{R as t}from"./iframe-VuE8PTxv.js";import{x as a}from"./RechartsWrapper-D6l1ngMW.js";import{R as p}from"./zIndexSlice-CcAx_CG2.js";import{C as n}from"./ComposedChart-DIeE3kpO.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CDpQuni6.js";import{X as l}from"./XAxis-BjPArd9Z.js";import{Y as h}from"./YAxis-ClCtJiBx.js";import{L as c}from"./Legend-C3eOncbx.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B8MXme8e.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CfyGzjgE.js";import"./redux-toolkit.esm-DQ6Ih-fJ.js";import"./index-CZAhXS4y.js";import"./index-BU_4eY9o.js";import"./polarAxisSelectors-CWkE3Phc.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BYO39o2F.js";import"./index-B1ztML1I.js";import"./renderedTicksSlice-DCvrPM6K.js";import"./index-CQ-DRfUd.js";import"./fillDefinitions-BqsD6cQx.js";import"./CartesianChart-CMUasS6m.js";import"./chartDataContext-53xseStf.js";import"./CategoricalChart-Dgiwh1FF.js";import"./getRadiusAndStrokeWidthFromDot-v6mtIxAa.js";import"./Layer-CewIE0jt.js";import"./Curve-DHEcBeoB.js";import"./types-CPvQ9oYQ.js";import"./step-C187Epdu.js";import"./path-BBMZd4YL.js";import"./useAnimationId-92hFpGkc.js";import"./dataEntryStyles-BH9jFh2c.js";import"./Label-CHRzII4X.js";import"./Text-BbBT9jXS.js";import"./ZIndexLayer-DF7KUTj6.js";import"./ActivePoints-shYCu0rI.js";import"./Dot-B-5Q68Wh.js";import"./activeStyles-Bh0UHTrQ.js";import"./Symbols-BfWhd83n.js";import"./symbol-Da8oCdry.js";import"./ErrorBarContext-BMQf8ZfM.js";import"./SetGraphicalItem-7kUUHQQF.js";import"./ActiveShapeUtils-S8vzR-Ey.js";import"./useEffectiveDataKey-DBEZLmpn.js";import"./CartesianAxis-T239jAvh.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
