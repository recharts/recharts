import{r as f,R as e}from"./iframe-CG42zXph.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BzGg-Aqd.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-D3VpAw2w.js";import{C as k}from"./ComposedChart-DZz-AOGT.js";import{X as K}from"./XAxis-xsM7SUYv.js";import{L as v}from"./Legend-Cv1ndkDV.js";import{B as a}from"./Bar-DyvmZ83v.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DDbxfic6.js";import"./get-DkFe6FfX.js";import"./Label-CUniXOO8.js";import"./Text-CVOFOoEG.js";import"./ZIndexLayer-D4qvyO_u.js";import"./index-TV_fQNAi.js";import"./index-DyFkLGmD.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-wvOrxu0x.js";import"./redux-toolkit.esm-BA9KyYUv.js";import"./axisSelectors-sMGZ42iZ.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CZ3J3hR9.js";import"./tags-1ets24TJ.js";import"./Layer-C8_o6RJq.js";import"./types-kJIvYfhP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CBXinj1V.js";import"./index-Bx3974Ev.js";import"./index-PrtuQCyE.js";import"./RechartsWrapper-IKaMXkSF.js";import"./index-C7se6jAF.js";import"./fillDefinitions-BZtx9mgN.js";import"./CartesianChart-GXh26QHF.js";import"./chartDataContext-DhmJGhzo.js";import"./CategoricalChart-Cpf25_iU.js";import"./Symbols-DGk4kua_.js";import"./symbol-u3As93ID.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CIwDXJ8V.js";import"./Rectangle-BPT7PFgp.js";import"./useAnimationId-DyR_GgL-.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DujITbce.js";import"./tooltipContext-9pIIde5v.js";import"./ErrorBarContext-CEsKMwmw.js";import"./activeStyles-B52t0XVA.js";import"./SetGraphicalItem-BRGnYqqr.js";import"./getZIndexFromUnknown-B_NEfZum.js";import"./useEffectiveDataKey-PNWmVvgl.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
