import{R as t}from"./iframe-BYUfLjyj.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DHUcW_0z.js";import{B as p}from"./BarChart-CB5vaxnd.js";import{X as l}from"./XAxis-DdsgX-yN.js";import{Y as h}from"./YAxis-CtaOS6vh.js";import{B as x}from"./Brush-PhQG7LYv.js";import{B as c}from"./Bar-QBgPzdhp.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CLpVehjd.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CTW9FCWn.js";import"./index-BkCJFHPz.js";import"./index-C-yXQy62.js";import"./RechartsWrapper-z_y-i9Pw.js";import"./axisSelectors-DdUPMYju.js";import"./polarAxisSelectors-C4OGkbm_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BJIVmE5T.js";import"./index-LpMmYhHB.js";import"./index-rV_ke-HA.js";import"./renderedTicksSlice-CsQ0kVd-.js";import"./index-BI3cGBnK.js";import"./fillDefinitions-B_honxpH.js";import"./CartesianChart-DTytTUQb.js";import"./chartDataContext-iBSGJXlN.js";import"./CategoricalChart-BljC2ufw.js";import"./CartesianAxis-D9iC_vBI.js";import"./Layer-BPXormFX.js";import"./Text-CSeuahba.js";import"./ZIndexLayer-CvItCfrE.js";import"./Label-NNVlpoJR.js";import"./types-h3-36z1l.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-Drv34zzT.js";import"./Rectangle-XU2ToEtv.js";import"./useAnimationId-D2UAMXXJ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-76HuZeFc.js";import"./tooltipContext-D7kEUKIz.js";import"./ErrorBarContext-B_Jlz-d2.js";import"./activeStyles-D9OlQ61l.js";import"./SetGraphicalItem-DjtqkGQ0.js";import"./getZIndexFromUnknown-gC5h0ZD_.js";import"./useEffectiveDataKey-BF4Mp5PQ.js";import"./useZoomAwareAnimation-BvzuNGgF.js";import"./omit-DmlsRcAO.js";import"./isArguments-D_mRQkS-.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
