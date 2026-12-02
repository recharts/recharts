import{R as t}from"./iframe-B5gDZdJ6.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-De0UEb4i.js";import{B as p}from"./BarChart-RO4Mz42d.js";import{X as l}from"./XAxis-D9c6FkaK.js";import{Y as h}from"./YAxis-DbhgCXPt.js";import{B as x}from"./Brush-DvVC0P74.js";import{B as c}from"./Bar-BgVsRAMQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-JGlHDO4Q.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BUdo2QxC.js";import"./index-Cvl1rCzQ.js";import"./index-_KTIbN_h.js";import"./RechartsWrapper-DmRWmWa4.js";import"./axisSelectors-PqraCkCz.js";import"./polarAxisSelectors-DwR4aeS8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CusdIQBF.js";import"./index-DxdHSYSM.js";import"./index-Bdfz6LW7.js";import"./renderedTicksSlice-ytPcz_9b.js";import"./index-B4BILKb8.js";import"./fillDefinitions-Bwl4qz_p.js";import"./CartesianChart-JbdPMehB.js";import"./chartDataContext-P8X1kP1S.js";import"./CategoricalChart-DPybnxpq.js";import"./CartesianAxis-0AMLv42x.js";import"./Layer-BmyQDs10.js";import"./Text-CHmMZPD5.js";import"./ZIndexLayer-D4cNCNlC.js";import"./Label-CvS1scfC.js";import"./types-CoQ-r3jI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-BBiDz2Wp.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CZhBcg_6.js";import"./useAnimationId-Bo8K4May.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-xEZaao2I.js";import"./tooltipContext-vfnjW5eb.js";import"./ErrorBarContext-CmF6j8Fe.js";import"./activeStyles-BJXYNeHf.js";import"./SetGraphicalItem-DvG7pfje.js";import"./getZIndexFromUnknown-jnEuF8-N.js";import"./useEffectiveDataKey-NCvVgOOs.js";import"./useZoomAwareAnimation-D9CWBFDf.js";import"./omit-CjyHmThP.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,ht as __namedExportsOrder,lt as default};
