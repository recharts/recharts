import{R as t}from"./iframe-CKMJOeJV.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BowowWZQ.js";import{B as p}from"./BarChart-DEhyHWtX.js";import{X as l}from"./XAxis-DNNvyAeu.js";import{Y as h}from"./YAxis-CRj7Y09B.js";import{B as x}from"./Brush-BRUDqLud.js";import{B as c}from"./Bar-B7Ec82eK.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cu5dNeQg.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CRsnA5u2.js";import"./index-Ch2-qKbM.js";import"./index-CfHqqt8-.js";import"./RechartsWrapper-S6QvhnWJ.js";import"./axisSelectors-DVcHIbCr.js";import"./polarAxisSelectors-Diz4bXtK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-W9YKZG52.js";import"./index-4JoHcLgc.js";import"./index-QUMGj96c.js";import"./renderedTicksSlice-8gNpRCZx.js";import"./index-CQ4de5om.js";import"./fillDefinitions-tNIqIIiM.js";import"./CartesianChart-B8lz9SED.js";import"./chartDataContext-unc28mDj.js";import"./CategoricalChart-Dg2KcAPX.js";import"./CartesianAxis-BnyZat7z.js";import"./Layer-4zao4VCJ.js";import"./Text-DqFQfrj8.js";import"./ZIndexLayer-BM_MvMEU.js";import"./Label-CLCn3YXH.js";import"./types-Bv-2UJcW.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-MtPEmRD-.js";import"./Rectangle-DuzvtCCp.js";import"./useAnimationId-DAgGIdW9.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BbUn4DnO.js";import"./tooltipContext-sc-E9dgF.js";import"./ErrorBarContext-DHkYNe-U.js";import"./activeStyles-rRgCVYOI.js";import"./SetGraphicalItem-D6qtTAug.js";import"./getZIndexFromUnknown-YMhTEhrD.js";import"./useEffectiveDataKey-Dsr2DoWu.js";import"./useZoomAwareAnimation-C4WgXsvk.js";import"./omit-GinWiKZO.js";import"./isArguments-C3EsF7Rg.js";const st={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},pt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
