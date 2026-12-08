import{R as e}from"./iframe-BXl_81OY.js";import{R as m}from"./zIndexSlice-Ce6ZxjCv.js";import{C as s}from"./ComposedChart-aGxFG1DN.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BIkVSTRR.js";import{X as f}from"./XAxis-D002BYdE.js";import{Y as l}from"./YAxis-qJ_cwqdh.js";import{R as d}from"./ReferenceDot-ibxzGrTc.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B72ogqoE.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Bq4_LG-o.js";import"./index-j2LVoBD-.js";import"./index-lX-TpieS.js";import"./RechartsWrapper-BhSb2_6r.js";import"./axisSelectors-0kKFzIda.js";import"./polarAxisSelectors-DZNyqU6p.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B2dCNPt6.js";import"./index-CQsr-j4F.js";import"./index-CxFVHvzb.js";import"./renderedTicksSlice-k_cSE0Zx.js";import"./index-Bxvi2pkw.js";import"./fillDefinitions-BChsH9dj.js";import"./CartesianChart-CgaqYGi2.js";import"./chartDataContext-BZPnLicn.js";import"./CategoricalChart-cEFlTf56.js";import"./CartesianAxis-BjEiDHSO.js";import"./Layer-DDVCUvU7.js";import"./Text-C-_IW7r9.js";import"./ZIndexLayer-Dqgp35Oc.js";import"./Label-Cxl8YhV9.js";import"./types-Bu8gRljY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-CFrlpu_P.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,Z={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},$=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(o=(n=t.parameters)==null?void 0:n.docs)==null?void 0:o.source}}};export{t as IfOverflow,$ as __namedExportsOrder,Z as default};
