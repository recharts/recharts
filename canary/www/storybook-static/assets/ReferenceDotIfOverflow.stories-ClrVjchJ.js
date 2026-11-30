import{R as e}from"./iframe-BwShuw20.js";import{R as m}from"./zIndexSlice-BIYFiB11.js";import{C as s}from"./ComposedChart-DctdBaKI.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CKZSiMjn.js";import{X as f}from"./XAxis-zWnc6Vqf.js";import{Y as l}from"./YAxis-BvuAkcAv.js";import{R as d}from"./ReferenceDot-XiGNCKnI.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cm6dCf_d.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-CT1E7Gjm.js";import"./index-C3o_lukT.js";import"./index-BvRixKHy.js";import"./RechartsWrapper-De91PBa7.js";import"./axisSelectors-CTzdDjJP.js";import"./polarAxisSelectors-DmGthGiF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BF8-0AZn.js";import"./index-CKS_tTX8.js";import"./index-DIbCPd2d.js";import"./renderedTicksSlice-BAqwjAN7.js";import"./index-CTV7WVM-.js";import"./fillDefinitions-Dzzh0JlE.js";import"./CartesianChart-No_w-Dj3.js";import"./chartDataContext-CHzdxGy7.js";import"./CategoricalChart-D6aI9DHt.js";import"./CartesianAxis-DTIcoepO.js";import"./Layer-Fe7oNeRj.js";import"./Text-D1RjNneD.js";import"./ZIndexLayer-v3tQm00q.js";import"./Label-Cq6qNYYz.js";import"./types-Dap9mHlR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Dot-zv4uP2VO.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
