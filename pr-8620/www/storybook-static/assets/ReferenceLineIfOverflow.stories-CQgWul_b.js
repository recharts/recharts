import{R as e}from"./iframe-finb0C64.js";import{R as a}from"./zIndexSlice-g17G9gGT.js";import{C as p}from"./ComposedChart-B5pe5yu5.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CvItI3Gb.js";import{X as f}from"./XAxis-DronaaAE.js";import{Y as l}from"./YAxis-BIThgNZf.js";import{L as d}from"./Line-CLNik0KD.js";import{R as h}from"./ReferenceLine-D4PBg67C.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DFgp_Nap.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DoRbuGj5.js";import"./index-D_0tqc6R.js";import"./index-C2BLdOdB.js";import"./RechartsWrapper-D-QAm0pR.js";import"./axisSelectors-BVdAUqxt.js";import"./polarAxisSelectors-CJ1aCWbG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Brh72gNC.js";import"./index-BFzfPe1c.js";import"./renderedTicksSlice-DVFbmNT3.js";import"./index-CaorkVnr.js";import"./fillDefinitions-oC3mF3oC.js";import"./CartesianChart-BrbHf0mO.js";import"./chartDataContext-CHaCW8cf.js";import"./CategoricalChart-CjY97ClO.js";import"./CartesianAxis-CGTJccLL.js";import"./tags-1ets24TJ.js";import"./Layer-BuLtd0us.js";import"./Text-JtqocICX.js";import"./ZIndexLayer-TM1Moemm.js";import"./Label-S0esl-eT.js";import"./types-WBVlN097.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-D4sHssYR.js";import"./Curve-Bbt8DpEQ.js";import"./step-CKca6jBw.js";import"./path-BBMZd4YL.js";import"./useAnimationId-C6voHSk8.js";import"./dataEntryStyles-i3SYKKd5.js";import"./ActivePoints-u4vxl-MH.js";import"./Dot-CYasr-Zo.js";import"./activeStyles-6mZIiDES.js";import"./Symbols-BDogStaO.js";import"./symbol-cr8gOnPa.js";import"./ErrorBarContext-D2s14gXi.js";import"./SetGraphicalItem-Cvt9OnVn.js";import"./ActiveShapeUtils-Dck-5eub.js";import"./useEffectiveDataKey-BwK33_6N.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <Line dataKey="uv" />
          <ReferenceLine ifOverflow="extendDomain" y={1700} />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const {
      findByText
    } = within(canvasElement);
    /**
     * assert that when ifOverflow="extendDomain" 1800 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(n=(o=t.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};export{t as IfOverflow,ve as __namedExportsOrder,we as default};
