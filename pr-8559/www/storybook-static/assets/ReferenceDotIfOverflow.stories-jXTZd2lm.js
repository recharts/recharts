import{R as e}from"./iframe-CRcOPndz.js";import{R as m}from"./zIndexSlice-E-NBtWRb.js";import{C as s}from"./ComposedChart-Bh1tKAZP.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-sc8xfypt.js";import{X as f}from"./XAxis-BZ8YWTvn.js";import{Y as l}from"./YAxis-CF8LERvk.js";import{R as d}from"./ReferenceDot-Dk3Zs9km.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CiALNuAM.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Cz8fGDm0.js";import"./index-ynIGpIVr.js";import"./index-B6Is_bap.js";import"./RechartsWrapper-Cs9HoAt_.js";import"./axisSelectors-Cdumai8d.js";import"./polarAxisSelectors-Ds_-SnIZ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DVicNxsl.js";import"./index-D6JbMjpb.js";import"./renderedTicksSlice-ClxUjj1q.js";import"./index-DckI20Gt.js";import"./fillDefinitions-BoOg7abR.js";import"./CartesianChart-BU9PZ8gK.js";import"./chartDataContext-CkgdWxLy.js";import"./CategoricalChart-CqCoIvYa.js";import"./CartesianAxis-C2WTVWDc.js";import"./tags-1ets24TJ.js";import"./Layer-z1eH24_r.js";import"./Text-CI_IsRtu.js";import"./ZIndexLayer-DzHyeAlv.js";import"./Label-Bgob1Obc.js";import"./types-DFkFDlHZ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-Dxb7HHde.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
