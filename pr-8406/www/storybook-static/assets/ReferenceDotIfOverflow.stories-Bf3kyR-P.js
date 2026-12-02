import{R as e}from"./iframe-Ci7fIxTq.js";import{R as m}from"./zIndexSlice-CYNvekQq.js";import{C as s}from"./ComposedChart-DgYLHG9s.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-Bi3kp4rX.js";import{X as f}from"./XAxis-DJt_Ekm-.js";import{Y as l}from"./YAxis-WBxINV4G.js";import{R as d}from"./ReferenceDot-CJmM7xLT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dtnaj5Ih.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CBe3F4L0.js";import"./index-Do0BB5dj.js";import"./index-CLPTl5Fh.js";import"./RechartsWrapper-C_8syDAU.js";import"./axisSelectors-DJW2bLVP.js";import"./polarAxisSelectors-B_K-RsL-.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DoU6mfz_.js";import"./index-DRSwwpe0.js";import"./index-BW12FFlL.js";import"./renderedTicksSlice-B59zXgNl.js";import"./index-BecRH1aD.js";import"./fillDefinitions-D_wQjOqF.js";import"./CartesianChart-tzYybs0q.js";import"./chartDataContext-0GYN-Vld.js";import"./CategoricalChart-D-LeNM4t.js";import"./CartesianAxis-De5ZquE4.js";import"./Layer-bJvDZT-a.js";import"./Text-C2OEIonf.js";import"./ZIndexLayer-DzQeQLJT.js";import"./Label-hftUR_om.js";import"./types-CA6XBQnJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Dot-yQefiGhu.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
