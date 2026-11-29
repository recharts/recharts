import{R as e}from"./iframe-BKNwyRz1.js";import{R as m}from"./zIndexSlice-DBCEuj4g.js";import{C as s}from"./ComposedChart-GvOhY8Xn.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DeM_4Qco.js";import{X as f}from"./XAxis-BskcsgPv.js";import{Y as l}from"./YAxis-D5bwNxR9.js";import{R as d}from"./ReferenceDot-8yzMdi-j.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BqXEabyw.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-BjF9AVep.js";import"./index-D55xDFRp.js";import"./index-CTS12npi.js";import"./RechartsWrapper-CYXZ2H5A.js";import"./axisSelectors-p6opHVsf.js";import"./polarAxisSelectors-C2gMbriF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-7jLS-yAQ.js";import"./index-Bwn5-ZKK.js";import"./index-nC1g_A_K.js";import"./renderedTicksSlice-DFXPQfOi.js";import"./index-NhLAgtPO.js";import"./fillDefinitions-BqF_cGSG.js";import"./CartesianChart-Dd4SZbBn.js";import"./chartDataContext-hGfXx8ib.js";import"./CategoricalChart-DM_u-VM6.js";import"./CartesianAxis-ADf9ujB2.js";import"./Layer-S0rO_c0F.js";import"./Text-BXkIwJg5.js";import"./ZIndexLayer-CX6LPgwO.js";import"./Label-C5AhTAAW.js";import"./types-BBIyyuW7.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Dot-DnA2uoor.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
