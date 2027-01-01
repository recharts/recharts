import{R as t}from"./iframe-BBMbOc_X.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-C-j-ysJz.js";import{B as p}from"./BarChart-Cv34k1yv.js";import{X as l}from"./XAxis-CdrPk8fy.js";import{Y as h}from"./YAxis-dk9GR8n9.js";import{B as x}from"./Brush-BPY6JRtz.js";import{B as c}from"./Bar-Cv7Fn6DO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-9y4Smr01.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-8MmnZXzc.js";import"./index-yQOiBYZs.js";import"./index-BhjLNdLK.js";import"./RechartsWrapper-BPH3aO2D.js";import"./axisSelectors-Cc7XTECD.js";import"./viewport-Ciz-inVK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BucAuAh5.js";import"./index-C8vAM4Xc.js";import"./renderedTicksSlice-BnoezkN7.js";import"./index-kpHcLiKp.js";import"./fillDefinitions-C23xpR-Q.js";import"./CartesianChart-Dd3zim4H.js";import"./chartDataContext-CsbOtlDt.js";import"./CategoricalChart-BUMWNF8C.js";import"./CartesianAxis-BeTziRrJ.js";import"./tags-1ets24TJ.js";import"./Layer-B2ym0fDq.js";import"./Text-GVbWBXYP.js";import"./ZIndexLayer-BMpDpCdI.js";import"./Label-BbpM34ay.js";import"./types-Cn4iB_4h.js";import"./getTicks-DdQz47DB.js";import"./zoomAnimationRegistry-DCoLqKzc.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getZIndexFromUnknown-DYoAQ-Uf.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CNdncmw2.js";import"./Rectangle-DRr31MY1.js";import"./useAnimationId-ZnFjz7QQ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CNfBFQwZ.js";import"./tooltipContext-1i8jlTrr.js";import"./ErrorBarContext-GZKJQxyj.js";import"./activeRowSelectors-cVC4HbuP.js";import"./activeStyles-CuvKckgj.js";import"./SetGraphicalItem-5JCDKTz-.js";import"./useEffectiveDataKey-ByTwycxx.js";import"./combineBarPosition-0kbRj0H-.js";const xt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},ct=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
