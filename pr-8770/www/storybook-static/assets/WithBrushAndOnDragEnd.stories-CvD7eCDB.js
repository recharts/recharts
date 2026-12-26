import{R as t}from"./iframe-DlWB1v4k.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BRW5onMq.js";import{B as p}from"./BarChart-MFzR43rM.js";import{X as l}from"./XAxis-DW-1l9SP.js";import{Y as h}from"./YAxis-CIhpyfjg.js";import{B as x}from"./Brush-DBmm1n20.js";import{B as c}from"./Bar-DA8BlkMf.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DQqGtGbV.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C_mv3BIc.js";import"./index-BY59mnn_.js";import"./index-OojxuZAt.js";import"./RechartsWrapper-BcQ5RZhY.js";import"./axisSelectors-BuGm_Gcs.js";import"./polarAxisSelectors-Bdt5c_Fz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BJ-bgUEk.js";import"./index-BeFf8sxG.js";import"./renderedTicksSlice-CAZggi0K.js";import"./index-BHienPro.js";import"./fillDefinitions-C9GNyTIe.js";import"./CartesianChart-Dw8ax5lo.js";import"./chartDataContext-DosgYC3P.js";import"./CategoricalChart-yQszKfhx.js";import"./CartesianAxis-CV8naIyJ.js";import"./tags-1ets24TJ.js";import"./Layer-Dpv8k6Uw.js";import"./Text-DStVJ364.js";import"./ZIndexLayer-BJwYy5bj.js";import"./Label-BEUUbKBP.js";import"./types-O4HgPabc.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CFE5M_iT.js";import"./Rectangle-CnKAAl2g.js";import"./useAnimationId-B9fIukM1.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Bjr47VyY.js";import"./tooltipContext-vR-8IwcK.js";import"./ErrorBarContext-COf0ZHLB.js";import"./activeStyles-CP861KzQ.js";import"./SetGraphicalItem-BCBs6IJg.js";import"./getZIndexFromUnknown-DYPTmkHl.js";import"./useEffectiveDataKey-BdOr0LIr.js";const st={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},pt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,pt as __namedExportsOrder,st as default};
