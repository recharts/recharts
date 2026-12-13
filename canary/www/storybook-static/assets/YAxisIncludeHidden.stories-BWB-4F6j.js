import{r as f,R as e}from"./iframe-B6H3bphw.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CZ4qZtH5.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-J6Ddc4B9.js";import{C as k}from"./ComposedChart-ZQueJczr.js";import{X as K}from"./XAxis-DHpxDDqE.js";import{L as v}from"./Legend-B_fnlP14.js";import{B as a}from"./Bar-B59RpTvr.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D3W1MoZg.js";import"./get-DkFe6FfX.js";import"./Label-Dq7RYP-P.js";import"./Text-avaXX_eO.js";import"./ZIndexLayer-DkCKluOn.js";import"./index-7ythTWwE.js";import"./index-CKQTIciX.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C3tSrBxi.js";import"./redux-toolkit.esm-CrNW_Pka.js";import"./axisSelectors-mOZs4BA2.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Bl-VEB1k.js";import"./tags-1ets24TJ.js";import"./Layer-BiZ52Bcs.js";import"./types-Cm_FJQL_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DvqmGiCd.js";import"./index-CwD4oQL-.js";import"./index-Dt7RZCgn.js";import"./RechartsWrapper-DpkwEj6E.js";import"./index-BUKCsSym.js";import"./fillDefinitions-BQVlUd8F.js";import"./CartesianChart-ovhYKs8Y.js";import"./chartDataContext-Dq_yJGbk.js";import"./CategoricalChart-BmXx5Csf.js";import"./Symbols-DbJt5h_4.js";import"./symbol-DDbwp39S.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DefNvLNy.js";import"./Rectangle-BGKWef3p.js";import"./useAnimationId-BqCcgd1u.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-wgwY1PVx.js";import"./tooltipContext-N4BwME3m.js";import"./ErrorBarContext-BJndqQb5.js";import"./activeStyles-D7MF3caF.js";import"./SetGraphicalItem-CroY5ty6.js";import"./getZIndexFromUnknown-wZA-KSsI.js";import"./useEffectiveDataKey-Bwe9h3Y1.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
