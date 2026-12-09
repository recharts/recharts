import{r as f,R as e}from"./iframe-BaWePghn.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BZteSVhp.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CfRO-S9Y.js";import{C as k}from"./ComposedChart-DqrMJo_s.js";import{X as K}from"./XAxis-BdfL48BE.js";import{L as v}from"./Legend-Bh9ROzIF.js";import{B as a}from"./Bar-CIcY1HxB.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bl-xNlGV.js";import"./get-DkFe6FfX.js";import"./Label-DkpCiO6i.js";import"./Text-DXqqgCui.js";import"./ZIndexLayer-BQ3fltsE.js";import"./index-CjdXJ58J.js";import"./index-C71hoTzR.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-D_klA-zj.js";import"./redux-toolkit.esm-D5g7anCQ.js";import"./axisSelectors-C4uEQ9w-.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-D8us7K50.js";import"./tags-1ets24TJ.js";import"./Layer-Do24uaVI.js";import"./types-CIqa_FxH.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-1xkMIEYJ.js";import"./index-XKtSshUy.js";import"./index-BLVCO4mk.js";import"./RechartsWrapper-DbEoIF6y.js";import"./index-B_K9MOrh.js";import"./fillDefinitions-DDK0n2TX.js";import"./CartesianChart-D5l2_28b.js";import"./chartDataContext-CQc3HbD0.js";import"./CategoricalChart-eBc3r1cd.js";import"./Symbols-Mbb_aacj.js";import"./symbol-6Ae1__d4.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CF0PTCEp.js";import"./Rectangle-hF29T7o-.js";import"./useAnimationId-DdX0TqDq.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BezdXoKb.js";import"./tooltipContext-Beu5ra9G.js";import"./ErrorBarContext-BCb_c76K.js";import"./activeStyles-CZToLsx4.js";import"./SetGraphicalItem-DND1--Nu.js";import"./getZIndexFromUnknown-Dy56V1Ky.js";import"./useEffectiveDataKey-C-mfynx5.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
