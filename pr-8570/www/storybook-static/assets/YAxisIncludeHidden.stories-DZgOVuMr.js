import{r as f,R as e}from"./iframe-CqPV2Tyq.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-DfVeoy15.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-O3QGWWMf.js";import{C as k}from"./ComposedChart-DFeg3wlT.js";import{X as K}from"./XAxis-B9cMhATV.js";import{L as v}from"./Legend-BbNET9bX.js";import{B as a}from"./Bar-BO624NC-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-gjMdEily.js";import"./get-DkFe6FfX.js";import"./Label-DKrW96wM.js";import"./Text-CCs1SfUo.js";import"./ZIndexLayer-Dmmu16FV.js";import"./index-D_Q2XeCQ.js";import"./index-DE-ZQC7t.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DxKhyATF.js";import"./redux-toolkit.esm-B3z6cWeT.js";import"./axisSelectors-Jhv_XqmM.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BDYL--XL.js";import"./tags-1ets24TJ.js";import"./Layer-UDvDtKpB.js";import"./types-D8BYeHTA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-ttIgFtmj.js";import"./index-XB-vK-oZ.js";import"./index-CcF9kbm7.js";import"./RechartsWrapper-CNyzlz3h.js";import"./index-CzyPUHf3.js";import"./fillDefinitions-DFHzZppa.js";import"./CartesianChart-DatPIPDQ.js";import"./chartDataContext-B_9Ff40A.js";import"./CategoricalChart-BJU9YpiL.js";import"./Symbols-LIK1cFrB.js";import"./symbol-IKFsiG9o.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CoNjy46n.js";import"./Rectangle-CXa-DRnL.js";import"./useAnimationId-C4slUqJ8.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BviyHGCr.js";import"./tooltipContext-Ccb6RQOB.js";import"./ErrorBarContext-DdwFP5Ye.js";import"./activeStyles-CbvyKV33.js";import"./SetGraphicalItem-AEzuk5Ff.js";import"./getZIndexFromUnknown-BFyWDBJT.js";import"./useEffectiveDataKey-D4BpfoUQ.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ee as __namedExportsOrder,xe as default};
