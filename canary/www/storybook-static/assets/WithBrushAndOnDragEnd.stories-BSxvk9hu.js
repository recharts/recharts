import{R as t}from"./iframe-ClX35Nu5.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CUJE7nsN.js";import{B as p}from"./BarChart-qwMUn9iU.js";import{X as l}from"./XAxis-BKoI_e0d.js";import{Y as h}from"./YAxis-DK6anhk5.js";import{B as x}from"./Brush-Bt-GvvmB.js";import{B as c}from"./Bar-BIT5Siyv.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DlwifkcA.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CacGhokq.js";import"./index-BeswcyzT.js";import"./index-Ds1Dnrj7.js";import"./RechartsWrapper-C_f3Af8f.js";import"./axisSelectors-BlwzMN7F.js";import"./polarAxisSelectors-DZeHLFMu.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CdQuslZb.js";import"./index-iN5nJ9rG.js";import"./renderedTicksSlice-CrZcw6wH.js";import"./index-rQt431HZ.js";import"./fillDefinitions-CvjMGEQC.js";import"./CartesianChart-DbeFDeVg.js";import"./chartDataContext-B-_r-Vbc.js";import"./CategoricalChart-DbLeSSUK.js";import"./CartesianAxis-DeejLAoV.js";import"./tags-1ets24TJ.js";import"./Layer-C6C8hmBo.js";import"./Text-DxwfobxP.js";import"./ZIndexLayer-BIpvPnBj.js";import"./Label-DW3k57zF.js";import"./types-Tc-MF5n4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CqNdPkrd.js";import"./Rectangle-tg0fhyje.js";import"./useAnimationId-pU69YRhs.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DYUQDpCg.js";import"./tooltipContext-CvOdq71f.js";import"./ErrorBarContext-DjGroCCy.js";import"./activeStyles-CImhq_E_.js";import"./SetGraphicalItem-DJLPo_qJ.js";import"./getZIndexFromUnknown-Cyh0Q_EW.js";import"./useEffectiveDataKey-CArB_Ujp.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
