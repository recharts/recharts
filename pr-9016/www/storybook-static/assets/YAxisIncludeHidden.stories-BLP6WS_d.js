import{r as f,R as e}from"./iframe-DEAd6Wo0.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-DvTqNpF4.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-iGnUsY3n.js";import{C as k}from"./ComposedChart-DnQcXeHu.js";import{X as K}from"./XAxis-CfYq8CYP.js";import{L as v}from"./Legend-a5BI5DTk.js";import{B as a}from"./Bar-BtSYAhPj.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-bh43URPq.js";import"./get-DkFe6FfX.js";import"./Label-BRfSwrcN.js";import"./Text-DngY6D-s.js";import"./ZIndexLayer-CK233klo.js";import"./index-Css3OBNu.js";import"./index-C8kEbdwq.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-Qmz63llJ.js";import"./redux-toolkit.esm-DeAMI53F.js";import"./zoomAnimationRegistry-CxsjsA1u.js";import"./renderedTicksSlice-Bgbc8ph4.js";import"./index-CxX-5FCd.js";import"./index-CchzHWMQ.js";import"./axisSelectors-B9WyKUgc.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BIU72Gvg.js";import"./tags-1ets24TJ.js";import"./Layer-B5HAtNGw.js";import"./types-DBkjAx3w.js";import"./getTicks-DRFDsWgw.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-BoWrl-ut.js";import"./index-D3mGVc_j.js";import"./fillDefinitions-BlRkNdT4.js";import"./CartesianChart-u2XNR6ec.js";import"./chartDataContext-DvHmwB0q.js";import"./CategoricalChart-CE_0Ki5z.js";import"./Symbols-BIHNAQFL.js";import"./symbol-CSW7pokn.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DfEIztSn.js";import"./Rectangle-DcJ-MexE.js";import"./useAnimationId-BZbYyIi0.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-umPMuJoa.js";import"./tooltipContext-CLgV0ZMZ.js";import"./ErrorBarContext-DNblaVd1.js";import"./activeRowSelectors-CLobwyvQ.js";import"./activeStyles-DObGsjaI.js";import"./SetGraphicalItem-BLwI5QF_.js";import"./getZIndexFromUnknown-m4e814ux.js";import"./useEffectiveDataKey-2wuWXZNd.js";import"./combineBarPosition-EOzJj2Oh.js";const Le={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Re=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const allKeys = Object.keys(pageData[0]);
    const [activeKeys, setActiveKeys] = useState(allKeys);

    /*
     * Toggles displayed bars when clicking on a legend item
     */
    const handleLegendClick: ComponentProps<typeof Legend>['onClick'] = (e: any) => {
      const key: string = e.dataKey;
      setActiveKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
    };
    return <>
        <h4>
          Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if
          \`includeHidden\`
        </h4>
        <ResponsiveContainer width="100%" height={500}>
          <ComposedChart data={pageData}>
            <XAxis dataKey="name" scale="band" />
            <YAxis includeHidden />
            <Legend onClick={handleLegendClick} />
            <Bar dataKey="pv" fill="blue" hide={!activeKeys.includes('pv')} />
            <Bar dataKey="amt" fill="green" hide={!activeKeys.includes('amt')} />
          </ComposedChart>
        </ResponsiveContainer>
      </>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Re as __namedExportsOrder,Le as default};
