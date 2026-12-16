import{R as e}from"./iframe-pw1FC4AW.js";import{R as a}from"./zIndexSlice-iAouLKh8.js";import{C as p}from"./ComposedChart-BcwSn8Br.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-Bnfagerd.js";import{X as f}from"./XAxis-C47YMdzH.js";import{Y as l}from"./YAxis-BhMVQFTj.js";import{L as d}from"./Line-BWjYNLwe.js";import{R as h}from"./ReferenceLine-V03XR43n.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D83-ev0V.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CvVIelmo.js";import"./index-B-UuDP3s.js";import"./index-BDzaDQ2v.js";import"./RechartsWrapper-DXvCsTCA.js";import"./axisSelectors-DNfBD5-_.js";import"./polarAxisSelectors-9nfBHfNI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-wR-m90Nl.js";import"./index-DirF9xsC.js";import"./renderedTicksSlice-BId3UrBn.js";import"./index-BhjOxBE8.js";import"./fillDefinitions-C1zvqsVP.js";import"./CartesianChart-7BllOkG7.js";import"./chartDataContext-fimPRh_C.js";import"./CategoricalChart-CjiVRipi.js";import"./CartesianAxis-COJWtDPl.js";import"./tags-1ets24TJ.js";import"./Layer-okuTi_Y_.js";import"./Text-DuGs21c0.js";import"./ZIndexLayer-D8k3nAZu.js";import"./Label-CA2xSrLT.js";import"./types-CfIWvhfq.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-BrIjeC6x.js";import"./dataEntryStyles-BEqJ4T0U.js";import"./Curve-DTKUWXHj.js";import"./step-DlldXyjQ.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DvTKiKYc.js";import"./ActivePoints-BRFSN3qA.js";import"./Dot-pX4039-K.js";import"./Symbols-D72G9oet.js";import"./symbol-dKLWsprx.js";import"./activeStyles-7Vv16Agk.js";import"./ErrorBarContext-Bmu0QTgC.js";import"./SetGraphicalItem-BYc-T66b.js";import"./ActiveShapeUtils-CydntjuP.js";import"./useEffectiveDataKey-D2K9xkrF.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
