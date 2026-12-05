import{R as e}from"./iframe-CKzpIcaA.js";import{R as m}from"./zIndexSlice-BFFvrBEM.js";import{C as s}from"./ComposedChart-CpbhPNgD.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-C5EADgPw.js";import{X as f}from"./XAxis-CM15sz2l.js";import{Y as l}from"./YAxis-Q81Vk6Q4.js";import{R as d}from"./ReferenceDot-BL0TG5_u.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C80Vs8Qx.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BteBST18.js";import"./index-BZHCDgPF.js";import"./index-C6IfummJ.js";import"./RechartsWrapper-Bta207QB.js";import"./axisSelectors-4uuCgAHd.js";import"./polarAxisSelectors-D2dMCdvi.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B9zk4HP5.js";import"./index-c2HGr-uU.js";import"./index-DSrXLYXD.js";import"./renderedTicksSlice-C4Kq3qDt.js";import"./index-SnkriB8B.js";import"./fillDefinitions-DfGtLTtT.js";import"./CartesianChart-CVyQCBLw.js";import"./chartDataContext-B6E4yQd8.js";import"./CategoricalChart-Ccv8h0HF.js";import"./CartesianAxis-2qrL6_3C.js";import"./Layer-BrjAzaMC.js";import"./Text-FNxvR9n-.js";import"./ZIndexLayer-xJ_rTZjk.js";import"./Label-jDe5xnIx.js";import"./types-Du8LyIVi.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Dot-8YBRLO2M.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
