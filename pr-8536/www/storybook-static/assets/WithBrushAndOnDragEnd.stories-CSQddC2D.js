import{R as t}from"./iframe-C39XAXSE.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-KZTZgzUz.js";import{B as p}from"./BarChart-FP8ci9Mn.js";import{X as l}from"./XAxis-DDh-SPN7.js";import{Y as h}from"./YAxis-BmfClZ49.js";import{B as x}from"./Brush-30kB8sGi.js";import{B as c}from"./Bar-CdTJRKDO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D_OHKrjC.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-B7gXil2i.js";import"./index-DkdV1SA8.js";import"./index-E67Nn2U5.js";import"./RechartsWrapper-B9qS9PVQ.js";import"./axisSelectors-BP2sgXgi.js";import"./polarAxisSelectors-BVry1cFe.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C8p-dO9Y.js";import"./index-DkzdllN7.js";import"./renderedTicksSlice-Bals52Nd.js";import"./index-W9EzK7UD.js";import"./fillDefinitions-TbCoCAeC.js";import"./CartesianChart-CPymeKzW.js";import"./chartDataContext-DTofVs67.js";import"./CategoricalChart-DYB4t47V.js";import"./CartesianAxis-BNWFL4KL.js";import"./Layer-CnL6sJpH.js";import"./Text-DIiegtv2.js";import"./ZIndexLayer-DbFSY22B.js";import"./Label-DEoliWcL.js";import"./types-D0t4ShoG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./dataEntryStyles-C31z5gfd.js";import"./Rectangle-B1_qqL0_.js";import"./useAnimationId-DU3K70Kk.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Dh55jj7y.js";import"./tooltipContext-BQhoe7sc.js";import"./ErrorBarContext-C6kH1z1i.js";import"./activeStyles-CBZf9DuR.js";import"./SetGraphicalItem-DsixadOi.js";import"./getZIndexFromUnknown-DXm675eH.js";import"./useEffectiveDataKey-mgen9lvF.js";import"./omit-Bbgti1Uv.js";import"./isArguments-DzvjNz4R.js";import"./toFinite-C8RTRdg6.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
