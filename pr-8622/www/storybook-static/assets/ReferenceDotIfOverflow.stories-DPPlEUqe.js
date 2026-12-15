import{R as e}from"./iframe-dYBgO_Iy.js";import{R as m}from"./zIndexSlice-4p5HS_po.js";import{C as s}from"./ComposedChart-DKX7gXla.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-FzGRtV17.js";import{X as f}from"./XAxis-DsX4ZXhM.js";import{Y as l}from"./YAxis-C9v02C4j.js";import{R as d}from"./ReferenceDot-BDsjFMrE.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CpwkwYaZ.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DlKHFfAs.js";import"./index-tCA4JWly.js";import"./index-Dpkpeymp.js";import"./RechartsWrapper-C5Z_Ve5q.js";import"./axisSelectors-BmbZpWyf.js";import"./polarAxisSelectors-DK3fntwS.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CRnwRvMx.js";import"./index-Ck7NfUXp.js";import"./renderedTicksSlice-BLz9KJXB.js";import"./index-BgtsyIa6.js";import"./fillDefinitions-Cy1dzaTX.js";import"./CartesianChart-D8YWhH9w.js";import"./chartDataContext-D2GHFbyt.js";import"./CategoricalChart-BjfwnvJF.js";import"./CartesianAxis-CnjRJJMy.js";import"./tags-1ets24TJ.js";import"./Layer-D_bWLTgy.js";import"./Text-CjNn0E8m.js";import"./ZIndexLayer-D5uR-9FC.js";import"./Label-CePTqmoN.js";import"./types-DADdezU5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-CUH-1p4t.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
