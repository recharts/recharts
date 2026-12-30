import{R as t}from"./iframe-DZDrvK1Y.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-M9ttmtYv.js";import{B as p}from"./BarChart-D6gLar0u.js";import{X as l}from"./XAxis-D7lev62a.js";import{Y as h}from"./YAxis-JbW6nS5I.js";import{B as x}from"./Brush-Datnd3tT.js";import{B as c}from"./Bar-BN8HAzQk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-gZDdDty1.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DbR9P35n.js";import"./index-DOAdxZIu.js";import"./index-CDhxNIcc.js";import"./RechartsWrapper-sJd4hLh1.js";import"./axisSelectors-DSyEGM1L.js";import"./viewport-B_ptTlOF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BzggtNDS.js";import"./index-BsVsIUvO.js";import"./renderedTicksSlice-Ciee5RmD.js";import"./index-W3y_eYZb.js";import"./fillDefinitions-CMD7IYRc.js";import"./CartesianChart-O4Iez95R.js";import"./chartDataContext-Cca0MUUv.js";import"./CategoricalChart-CzmtS6_o.js";import"./CartesianAxis-BFhNJNHe.js";import"./tags-1ets24TJ.js";import"./Layer-QzFbAs49.js";import"./Text-Atd89saA.js";import"./ZIndexLayer-CTA7nHod.js";import"./Label-DdB4EfG3.js";import"./types-OF_kbAfo.js";import"./getTicks-Cr_BNLmP.js";import"./zoomAnimationRegistry-Dg4yrkfi.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D4dlx2Ib.js";import"./Rectangle-CfhT5wHi.js";import"./useAnimationId-DOo5RkaZ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DG7Y5s1H.js";import"./tooltipContext-D585smKD.js";import"./ErrorBarContext-DbgmGpPB.js";import"./activeRowSelectors-BXrhG8wd.js";import"./activeStyles-BPmpmTie.js";import"./SetGraphicalItem-BE9nfXjJ.js";import"./getZIndexFromUnknown-HfOsQzsc.js";import"./useEffectiveDataKey-BUxooJfo.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,xt as __namedExportsOrder,ht as default};
