import{R as t}from"./iframe-C_ZUne4V.js";import{x as a}from"./RechartsWrapper-C7Q7BuWb.js";import{R as p}from"./zIndexSlice-ByAxs1Yb.js";import{C as n}from"./ComposedChart-CEuTKruJ.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-U3avtz27.js";import{X as l}from"./XAxis-KYJyRJ9V.js";import{Y as h}from"./YAxis-COvp4J-4.js";import{L as c}from"./Legend-kjlJEB9q.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BRFHphrT.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CNgyiH1g.js";import"./redux-toolkit.esm-DVtzO5Sm.js";import"./index-a0zwYhLC.js";import"./index--p-T6IM2.js";import"./polarAxisSelectors-BRku_jks.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CocGB4Zy.js";import"./index-COJ8zEZY.js";import"./renderedTicksSlice-BHG_3LuD.js";import"./index-CDhpWuVq.js";import"./fillDefinitions-qnoIK05q.js";import"./CartesianChart-D8Cu5wcr.js";import"./chartDataContext-BP29Nc8l.js";import"./CategoricalChart-XpZF_hg5.js";import"./getMaxDotSize-l27KwiuR.js";import"./dataEntryStyles-JN573F-v.js";import"./Label-DABxAoYM.js";import"./Text-DGJQ_Huo.js";import"./ZIndexLayer-BB9Eb-qs.js";import"./Layer-qUe5c4Pw.js";import"./Curve-GXhok_Ac.js";import"./types-C8emQewL.js";import"./step-D16a3x70.js";import"./path-BBMZd4YL.js";import"./useAnimationId-8B_SvI0K.js";import"./ActivePoints-BdKpsxMs.js";import"./Dot-BQPzYhWr.js";import"./Symbols-CtgLBLpj.js";import"./symbol-8THK6fzq.js";import"./activeStyles-9gEEK7mz.js";import"./ErrorBarContext-DsVssA69.js";import"./SetGraphicalItem-DMQfeoRH.js";import"./ActiveShapeUtils-C6Hg8XVC.js";import"./useEffectiveDataKey-BAw5iZDT.js";import"./CartesianAxis-dXL7UU3D.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
