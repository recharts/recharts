import{R as e}from"./iframe-Dj_jyNx9.js";import{R as m}from"./zIndexSlice-BweGKyOq.js";import{C as s}from"./ComposedChart-Br7mScJv.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DGMKdp1B.js";import{X as f}from"./XAxis-B7D7geMR.js";import{Y as l}from"./YAxis-5AX3__xU.js";import{R as d}from"./ReferenceDot-DSlIBt2V.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-NorcM_GI.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BXB3QDcS.js";import"./index-BBhTvt05.js";import"./index-Bidi0iQG.js";import"./RechartsWrapper-D-0V28Kd.js";import"./axisSelectors-CQ2jeVxW.js";import"./polarAxisSelectors-iA3nfkjA.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B3wD0meM.js";import"./index-XDyR4fYS.js";import"./index-BHWWOqam.js";import"./renderedTicksSlice-38i3FiGS.js";import"./index-ILBBlly6.js";import"./fillDefinitions-DjC1gCEn.js";import"./CartesianChart-Bl1ubf3R.js";import"./chartDataContext-lvssOc74.js";import"./CategoricalChart-D5xZKRjA.js";import"./CartesianAxis-Bb3Y-RiS.js";import"./Layer-0zn_caeS.js";import"./Text-C6uNocyP.js";import"./ZIndexLayer-CBArRGuY.js";import"./Label-Ch_p7Wue.js";import"./types-Bs21hPlZ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Dot-CT-diDX8.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
          <ReferenceDot ifOverflow="extendDomain" x="Page E" y={1700} r={100} />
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
     * assert that when ifOverflow="extendDomain" 1900 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(o=(n=t.parameters)==null?void 0:n.docs)==null?void 0:o.source}}};export{t as IfOverflow,ee as __namedExportsOrder,$ as default};
