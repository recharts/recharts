import{R as t}from"./iframe-wyeCW37-.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-Cy_hmm_g.js";import{B as p}from"./BarChart-CDz9XXAc.js";import{X as l}from"./XAxis-BaCIBWuf.js";import{Y as h}from"./YAxis-COhrE0nA.js";import{B as x}from"./Brush-D1yKrFa6.js";import{B as c}from"./Bar-B1JBhTuf.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DL_EkvYk.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BtR1lWhE.js";import"./index-BeBZtTbz.js";import"./index-DqcukBAV.js";import"./RechartsWrapper-Bui2_24A.js";import"./axisSelectors-DjFwaGto.js";import"./viewport-CayyG03-.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-FiB27ht_.js";import"./index-CNX64Nzp.js";import"./renderedTicksSlice-bZ132K_A.js";import"./index-0bgKAvgt.js";import"./fillDefinitions-B-vL0c32.js";import"./CartesianChart-BAX7ZQD9.js";import"./chartDataContext-F6EGdVaq.js";import"./CategoricalChart-B4oMoKcL.js";import"./CartesianAxis-DAI-U96m.js";import"./tags-1ets24TJ.js";import"./Layer-Cl0xt6wk.js";import"./Text-Ch2CeeJ-.js";import"./ZIndexLayer-DOszyqQ5.js";import"./Label-DthcoK8y.js";import"./types-BhX68EiU.js";import"./getTicks-829hyBfr.js";import"./zoomAnimationRegistry-BcpR06QC.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getZIndexFromUnknown-DgUmpCSH.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CpXOlxtx.js";import"./Rectangle-0mH4qfXq.js";import"./useAnimationId-BUP979hT.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CxAChotH.js";import"./tooltipContext-AZn4-fAd.js";import"./ErrorBarContext-BC17PUOb.js";import"./activeRowSelectors-C7oO_Hob.js";import"./activeStyles-DcfukKw3.js";import"./SetGraphicalItem-jt_aafCP.js";import"./useEffectiveDataKey-BKYWJRUs.js";import"./combineBarPosition-DlJPdYJt.js";const xt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},ct=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,ct as __namedExportsOrder,xt as default};
