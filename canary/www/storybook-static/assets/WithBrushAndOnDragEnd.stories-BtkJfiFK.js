import{R as t}from"./iframe-QTBnpnD-.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-J8dZteWZ.js";import{B as p}from"./BarChart-BKFxDWTw.js";import{X as l}from"./XAxis-DyYcOARr.js";import{Y as h}from"./YAxis-CDgu9Yml.js";import{B as x}from"./Brush-Zwok0Z_o.js";import{B as c}from"./Bar--N67iRWJ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DqPTBhsP.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-hXmM-T6B.js";import"./index-CZJnvayc.js";import"./index-Cz169N7N.js";import"./RechartsWrapper-EfA_r3ZY.js";import"./axisSelectors-BLe7uPz-.js";import"./polarAxisSelectors-Cc1fddMM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Cus9SOef.js";import"./index-DO108U9B.js";import"./renderedTicksSlice-qw8_KmfX.js";import"./index-o1YSf-ed.js";import"./fillDefinitions-mLSplzgz.js";import"./CartesianChart-CLWVy31G.js";import"./chartDataContext-CPQTrIoT.js";import"./CategoricalChart-DDPgnD60.js";import"./CartesianAxis-BbYCRXuy.js";import"./Layer-Zs4nzhs8.js";import"./Text-DJ1qTUyL.js";import"./ZIndexLayer-ixIDrLJx.js";import"./Label-CKFxPOUD.js";import"./types-BnFewUmA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./dataEntryStyles-7AZ3-qUO.js";import"./Rectangle-tAYdJzfV.js";import"./useAnimationId-D4LFcsyy.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DRoxSitr.js";import"./tooltipContext-BTMrI4e4.js";import"./ErrorBarContext-C0ENTpHK.js";import"./activeStyles-CFD6ip_x.js";import"./SetGraphicalItem-CUQRvlSv.js";import"./getZIndexFromUnknown-CWDFjKIC.js";import"./useEffectiveDataKey-kM5wa7Ed.js";import"./omit-BjdUAqaA.js";import"./isArguments-DzvjNz4R.js";import"./toFinite-C8RTRdg6.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,lt as __namedExportsOrder,pt as default};
