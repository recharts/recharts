import{R as e}from"./iframe-C4D6umSF.js";import{R as a}from"./zIndexSlice-Dpj3K3HG.js";import{C as p}from"./ComposedChart-BBSBY0Pu.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CwLgII8t.js";import{X as f}from"./XAxis-MPWl1vSQ.js";import{Y as l}from"./YAxis-Bl_AS_p_.js";import{L as d}from"./Line-CpT77Ry1.js";import{R as h}from"./ReferenceLine-CBVfgkAm.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-cIEmhIQb.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CqWKusGE.js";import"./index-CYoiTywk.js";import"./index-C7EuyErn.js";import"./RechartsWrapper-B1obIGPp.js";import"./axisSelectors-Bam__OHV.js";import"./polarAxisSelectors-_sGPMHw3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DvJhDwDo.js";import"./index-UDZfCN6h.js";import"./renderedTicksSlice-CSnBOxk2.js";import"./index-B9uxeUv0.js";import"./fillDefinitions-WqcpO2TD.js";import"./CartesianChart-Cksh85bV.js";import"./chartDataContext-CcnnyqKA.js";import"./CategoricalChart-DpcllboN.js";import"./CartesianAxis-BXLBBvab.js";import"./tags-1ets24TJ.js";import"./Layer-ByaqoHUO.js";import"./Text-nm5T_-yg.js";import"./ZIndexLayer-i9bkRWfC.js";import"./Label-B1xJ3MOM.js";import"./types-CuJ7im-L.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-BAbAHVJ4.js";import"./dataEntryStyles-YJ6Zm2kX.js";import"./Curve-C8c2hDC9.js";import"./step-BKAWmPiv.js";import"./path-BBMZd4YL.js";import"./useAnimationId-ldqBvHFm.js";import"./ActivePoints-1X1RxCuB.js";import"./Dot-K4AkKLkW.js";import"./Symbols-CfKfHV_f.js";import"./symbol-BWlGUZZ5.js";import"./activeStyles-XiuUxhqZ.js";import"./ErrorBarContext-DRq3ujak.js";import"./SetGraphicalItem-BRkUZ6Tq.js";import"./ActiveShapeUtils-Bc6lPwbf.js";import"./useEffectiveDataKey-4x01fZIe.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
