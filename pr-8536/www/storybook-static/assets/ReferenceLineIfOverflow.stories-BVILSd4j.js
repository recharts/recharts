import{R as e}from"./iframe-C39XAXSE.js";import{R as a}from"./zIndexSlice-KZTZgzUz.js";import{C as p}from"./ComposedChart-D_t0e0e1.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-C-aUc2rX.js";import{X as f}from"./XAxis-DDh-SPN7.js";import{Y as l}from"./YAxis-BmfClZ49.js";import{L as d}from"./Line-9fcfIMbt.js";import{R as h}from"./ReferenceLine-Cz9VnHvG.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D_OHKrjC.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-B7gXil2i.js";import"./index-DkdV1SA8.js";import"./index-E67Nn2U5.js";import"./RechartsWrapper-B9qS9PVQ.js";import"./axisSelectors-BP2sgXgi.js";import"./polarAxisSelectors-BVry1cFe.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C8p-dO9Y.js";import"./index-DkzdllN7.js";import"./renderedTicksSlice-Bals52Nd.js";import"./index-W9EzK7UD.js";import"./fillDefinitions-TbCoCAeC.js";import"./CartesianChart-CPymeKzW.js";import"./chartDataContext-DTofVs67.js";import"./CategoricalChart-DYB4t47V.js";import"./CartesianAxis-BNWFL4KL.js";import"./Layer-CnL6sJpH.js";import"./Text-DIiegtv2.js";import"./ZIndexLayer-DbFSY22B.js";import"./Label-DEoliWcL.js";import"./types-D0t4ShoG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./getRadiusAndStrokeWidthFromDot-Cm4aaoUY.js";import"./Curve-BQO4SVRh.js";import"./step-G2tIeq8g.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DU3K70Kk.js";import"./dataEntryStyles-C31z5gfd.js";import"./ActivePoints-DozOiIqQ.js";import"./Dot-bRJfAdYb.js";import"./activeStyles-CBZf9DuR.js";import"./Symbols-Bw7TzcLW.js";import"./symbol-Bdcw3aZv.js";import"./ErrorBarContext-C6kH1z1i.js";import"./SetGraphicalItem-DsixadOi.js";import"./ActiveShapeUtils-Dh55jj7y.js";import"./useEffectiveDataKey-mgen9lvF.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
