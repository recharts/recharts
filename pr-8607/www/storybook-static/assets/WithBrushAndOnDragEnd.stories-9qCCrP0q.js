import{R as t}from"./iframe-XS4B2g3a.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-C4iywRmo.js";import{B as p}from"./BarChart-DsNdI2ib.js";import{X as l}from"./XAxis-DI5iCR6E.js";import{Y as h}from"./YAxis-CehL9gsc.js";import{B as x}from"./Brush-SGtHL6ZI.js";import{B as c}from"./Bar-CxlooUWp.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cd_RTWlE.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-D_-egrGa.js";import"./index-Y9Rhs6rh.js";import"./index-BtgSxlWd.js";import"./RechartsWrapper-ZyHaY6GT.js";import"./axisSelectors-Bdp0vA1p.js";import"./polarAxisSelectors-bpLVCk5r.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-8c5WlgpL.js";import"./index-h2bMB0Xn.js";import"./renderedTicksSlice-B7bzkb46.js";import"./index-iJW0u1vq.js";import"./fillDefinitions-BCkgSkxb.js";import"./CartesianChart-CziFnfJ6.js";import"./chartDataContext-wKuF9BEO.js";import"./CategoricalChart-CMqVDopo.js";import"./CartesianAxis-yib7gb_K.js";import"./tags-1ets24TJ.js";import"./Layer-lpzpwqMR.js";import"./Text-Jqds_VhH.js";import"./ZIndexLayer-CQ-T75kk.js";import"./Label-eY9KIBG0.js";import"./types-C0SV9NMN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-NTIbzpIj.js";import"./Rectangle-BqAu19EB.js";import"./useAnimationId-SPTr1Zip.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-YfgdNiZD.js";import"./tooltipContext-B1UNUEWT.js";import"./ErrorBarContext-BmcUYtrH.js";import"./activeStyles-BEIHVCM-.js";import"./SetGraphicalItem-DfwV87hQ.js";import"./getZIndexFromUnknown-Cf20jf0h.js";import"./useEffectiveDataKey-GetV5F6X.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dragIndexes, setDragIndexes] = React.useState<BrushStartEndIndex>({
      startIndex: 0,
      endIndex: dateWithValueData.length - 1
    });
    return (
      // Calc compensates for the text above the chart
      <div style={{
        width: '100%',
        height: 'calc(100% - 84px)'
      }}>
        <div>
          Start index:
          {dragIndexes.startIndex}
        </div>
        <div>
          End index:
          {dragIndexes.endIndex}
        </div>
        <ResponsiveContainer>
          <BarChart data={dateWithValueData}>
            <XAxis dataKey="value" />
            <YAxis />
            <Brush dataKey="name" height={30} onDragEnd={indexes => {
              setDragIndexes(indexes as BrushStartEndIndex);
            }} />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,st as __namedExportsOrder,mt as default};
