import{R as t}from"./iframe-By8qh7SO.js";import{x as a}from"./RechartsWrapper-8JRUcZyg.js";import{R as p}from"./zIndexSlice-DYvehdKD.js";import{C as n}from"./ComposedChart-Bi8FXjYO.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-BKRhNG7B.js";import{X as l}from"./XAxis-DZAssLIi.js";import{Y as h}from"./YAxis-DxBcd82g.js";import{L as c}from"./Legend-BSfd83ER.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D-r7glpV.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CLyUm9e_.js";import"./redux-toolkit.esm-DS5_RH6Z.js";import"./index-ClituBb1.js";import"./index-CDaF1yq8.js";import"./polarAxisSelectors-BRNAWC_f.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-u_bsmvqB.js";import"./index-BfRBpH0q.js";import"./renderedTicksSlice-C273z-X2.js";import"./index-DZnZyv4Y.js";import"./fillDefinitions-CiWN9NlX.js";import"./CartesianChart-CglVpfIB.js";import"./chartDataContext-krev5TFL.js";import"./CategoricalChart-D2js4yPE.js";import"./getMaxDotSize-Duh4fGTO.js";import"./dataEntryStyles-C2Od05qo.js";import"./Label-D57gUSEZ.js";import"./Text-D4HAjz3F.js";import"./ZIndexLayer-D6r_EaQ4.js";import"./Layer-UZpy6dgC.js";import"./Curve-CcnOEgUr.js";import"./types-Bht9R2B7.js";import"./step-7DsiQhcv.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Did7KwJ3.js";import"./ActivePoints-CTsNPQMA.js";import"./Dot--Looyrtl.js";import"./Symbols-Xee4xetd.js";import"./symbol-DaUgGUZM.js";import"./activeStyles-Co4xid9S.js";import"./ErrorBarContext-Cg0GPlln.js";import"./SetGraphicalItem-D9iXrNQj.js";import"./ActiveShapeUtils-BzamCSKz.js";import"./useEffectiveDataKey-BD_ET-sv.js";import"./CartesianAxis-C6uXpSOO.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
