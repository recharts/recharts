import{R as t}from"./iframe-h794G4Sj.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-fa8JD1c9.js";import{B as p}from"./BarChart-DjE2xQ7I.js";import{X as l}from"./XAxis-B9e4GSpX.js";import{Y as h}from"./YAxis-Oaf1urWW.js";import{B as x}from"./Brush-CfLtQqct.js";import{B as c}from"./Bar-GoSwmW4j.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-De7ErHWO.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BFpNA_gk.js";import"./index-BZ0Ccd3G.js";import"./index-DBGzGKlO.js";import"./RechartsWrapper-m6iQ7cUB.js";import"./axisSelectors-SSDbeytH.js";import"./polarAxisSelectors-BMHHxtCy.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DqT7rVOj.js";import"./index-CUkUjyeS.js";import"./index-Q5WUkjul.js";import"./renderedTicksSlice-D373awOc.js";import"./index-DD1DHM3v.js";import"./fillDefinitions-C6k7Ztsx.js";import"./CartesianChart-TpkrowFj.js";import"./chartDataContext-DAXHxWmA.js";import"./CategoricalChart-Cl_ShRLp.js";import"./CartesianAxis-DEns_wVK.js";import"./Layer-op-XsDsj.js";import"./Text-D1POLMSv.js";import"./ZIndexLayer-DZTbsFii.js";import"./Label-Cmvz8pQK.js";import"./types-DUcX0zXJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-D-UKgLz5.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BBTH01Ch.js";import"./useAnimationId-B8KuKJI3.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-iO6Nil77.js";import"./tooltipContext-DqP1-TaJ.js";import"./ErrorBarContext-fL-metzF.js";import"./activeStyles-D-M9lTY0.js";import"./SetGraphicalItem-CKGXrCVU.js";import"./getZIndexFromUnknown-tRC0FTIw.js";import"./useEffectiveDataKey-DNsSTqkn.js";import"./useZoomAwareAnimation-DJ8ZkwK1.js";import"./omit-nNB4pXee.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
