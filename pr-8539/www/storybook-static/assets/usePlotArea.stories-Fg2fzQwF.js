import{R as t}from"./iframe-kr0LkBgU.js";import{x as a}from"./RechartsWrapper-U9wU2JCE.js";import{R as p}from"./zIndexSlice-i2i9rpVo.js";import{C as n}from"./ComposedChart-BYlnYXuN.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-sL-lYEXg.js";import{X as l}from"./XAxis-Tn3qz8Zb.js";import{Y as h}from"./YAxis-Db-PfoKY.js";import{L as c}from"./Legend-BF1PpXbc.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Buqalxji.js";import"./get-DkFe6FfX.js";import"./axisSelectors-3phwB3pN.js";import"./redux-toolkit.esm-D1t5hLeq.js";import"./index-DqvUgKFb.js";import"./index-CPMl80wu.js";import"./polarAxisSelectors-DUvrwbdR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DkEbRUA_.js";import"./index-Cg7BdCv_.js";import"./renderedTicksSlice-By2_kCZt.js";import"./index-BR2kXp1w.js";import"./fillDefinitions-DA3rzRtw.js";import"./CartesianChart-Bm5qi5qr.js";import"./chartDataContext-CpfY5xRc.js";import"./CategoricalChart-9bIOSGhK.js";import"./getRadiusAndStrokeWidthFromDot-CqZ1V_fy.js";import"./Layer-CELZ4qB5.js";import"./Curve-B3MWm83w.js";import"./types-BC5h4g4S.js";import"./step-SwE7ly3E.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CfqiN5Uy.js";import"./dataEntryStyles-D6MWseci.js";import"./Label-BCvaCb_C.js";import"./Text-ghtRXVrh.js";import"./ZIndexLayer-MnlitPsG.js";import"./ActivePoints-BP5TUMDX.js";import"./Dot-yny0zXsh.js";import"./activeStyles-DhcrpzI1.js";import"./Symbols-B7yaX---.js";import"./symbol-m1LW3Z4S.js";import"./ErrorBarContext-DfHuhb1q.js";import"./SetGraphicalItem-CJTbqdeI.js";import"./ActiveShapeUtils-CJmg0nVs.js";import"./useEffectiveDataKey-DcCHiSsy.js";import"./CartesianAxis-CDok15Nj.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
