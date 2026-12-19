import{r as f,R as e}from"./iframe-BaA2FupK.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-DueCeiO_.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DFW9wZdN.js";import{C as k}from"./ComposedChart-4_kDdSiP.js";import{X as K}from"./XAxis-DAFSsu6t.js";import{L as v}from"./Legend-CWZyqXit.js";import{B as a}from"./Bar-BkpF6lHe.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Br9SzO8s.js";import"./get-DkFe6FfX.js";import"./Label-BrXTZ7Qb.js";import"./Text-CXgQZN2q.js";import"./ZIndexLayer-ZK5mLpvj.js";import"./index-C5m5WUYy.js";import"./index-wEVPaW7w.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Bzrw5b0j.js";import"./redux-toolkit.esm-vk41_pqK.js";import"./axisSelectors-CpsmAs32.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-B3VJkySj.js";import"./tags-1ets24TJ.js";import"./Layer-DsDnaKyG.js";import"./types-gQkfoTHd.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BknCt-Ax.js";import"./index-DScyeDu9.js";import"./index-uBS_Q0kk.js";import"./RechartsWrapper-CBOmlCj0.js";import"./index-Dkddm-QP.js";import"./fillDefinitions-C5NqRV6j.js";import"./CartesianChart-D0QrgsVw.js";import"./chartDataContext-CzgUVSkE.js";import"./CategoricalChart-DIA5g-2r.js";import"./Symbols-C0QzHDmk.js";import"./symbol-DFAU0D8w.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CZW_NQy8.js";import"./Rectangle-UPPYvlhp.js";import"./useAnimationId-yw1u17DC.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CN8ZQRCi.js";import"./tooltipContext-CSp7puSJ.js";import"./ErrorBarContext-C7q-9zFF.js";import"./activeStyles-DEWqSi5Y.js";import"./SetGraphicalItem-CzyDFyev.js";import"./getZIndexFromUnknown-CqSHBm1R.js";import"./useEffectiveDataKey-CCJgg9tu.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
