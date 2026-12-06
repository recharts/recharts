import{R as e}from"./iframe-C-rkHSNG.js";import{R as m}from"./zIndexSlice-C0uhX5X3.js";import{C as s}from"./ComposedChart-BgVG8jh4.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DG3xsP-0.js";import{X as f}from"./XAxis-D5g9-wFc.js";import{Y as l}from"./YAxis-DJmsssk1.js";import{R as d}from"./ReferenceDot-CJQFimyi.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-pRXkyr8-.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DdlZuRlH.js";import"./index-B_ciz8ca.js";import"./index-DDvfF1eZ.js";import"./RechartsWrapper-IfbJs7ei.js";import"./axisSelectors-D_M7O9nA.js";import"./polarAxisSelectors-wQ4sXOrN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DJGtw0c3.js";import"./index-Dz8kH4L6.js";import"./index-4HzP58Yk.js";import"./renderedTicksSlice-C7vb8IB5.js";import"./index-D-7-FjpG.js";import"./fillDefinitions-CmzII_yn.js";import"./CartesianChart-CoBRLJ9N.js";import"./chartDataContext-BxWoZgLL.js";import"./CategoricalChart-CsQSlAS_.js";import"./CartesianAxis-DW0t_9NS.js";import"./Layer-DTGZxjrM.js";import"./Text-BvbeztGN.js";import"./ZIndexLayer-BmB6a_lv.js";import"./Label-D_1pfrMh.js";import"./types-BVLh6r84.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Dot-CiJmC0NG.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
