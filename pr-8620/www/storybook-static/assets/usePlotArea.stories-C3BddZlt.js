import{R as t}from"./iframe-finb0C64.js";import{x as a}from"./RechartsWrapper-D-QAm0pR.js";import{R as p}from"./zIndexSlice-g17G9gGT.js";import{C as n}from"./ComposedChart-B5pe5yu5.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CLNik0KD.js";import{X as l}from"./XAxis-DronaaAE.js";import{Y as h}from"./YAxis-BIThgNZf.js";import{L as c}from"./Legend-CGByIcmn.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DFgp_Nap.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BVdAUqxt.js";import"./redux-toolkit.esm-DoRbuGj5.js";import"./index-D_0tqc6R.js";import"./index-C2BLdOdB.js";import"./polarAxisSelectors-CJ1aCWbG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Brh72gNC.js";import"./index-BFzfPe1c.js";import"./renderedTicksSlice-DVFbmNT3.js";import"./index-CaorkVnr.js";import"./fillDefinitions-oC3mF3oC.js";import"./CartesianChart-BrbHf0mO.js";import"./chartDataContext-CHaCW8cf.js";import"./CategoricalChart-CjY97ClO.js";import"./getRadiusAndStrokeWidthFromDot-D4sHssYR.js";import"./Layer-BuLtd0us.js";import"./Curve-Bbt8DpEQ.js";import"./types-WBVlN097.js";import"./step-CKca6jBw.js";import"./path-BBMZd4YL.js";import"./useAnimationId-C6voHSk8.js";import"./dataEntryStyles-i3SYKKd5.js";import"./Label-S0esl-eT.js";import"./Text-JtqocICX.js";import"./ZIndexLayer-TM1Moemm.js";import"./ActivePoints-u4vxl-MH.js";import"./Dot-CYasr-Zo.js";import"./activeStyles-6mZIiDES.js";import"./Symbols-BDogStaO.js";import"./symbol-cr8gOnPa.js";import"./ErrorBarContext-D2s14gXi.js";import"./SetGraphicalItem-Cvt9OnVn.js";import"./ActiveShapeUtils-Dck-5eub.js";import"./useEffectiveDataKey-BwK33_6N.js";import"./CartesianAxis-CGTJccLL.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
