import{r as f,R as e}from"./iframe-By8qh7SO.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-DxBcd82g.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DYvehdKD.js";import{C as k}from"./ComposedChart-Bi8FXjYO.js";import{X as K}from"./XAxis-DZAssLIi.js";import{L as v}from"./Legend-BSfd83ER.js";import{B as a}from"./Bar-DA5mCMY2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D-r7glpV.js";import"./get-DkFe6FfX.js";import"./Label-D57gUSEZ.js";import"./Text-D4HAjz3F.js";import"./ZIndexLayer-D6r_EaQ4.js";import"./index-ClituBb1.js";import"./index-CDaF1yq8.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BRNAWC_f.js";import"./redux-toolkit.esm-DS5_RH6Z.js";import"./axisSelectors-CLyUm9e_.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-C6uXpSOO.js";import"./tags-1ets24TJ.js";import"./Layer-UZpy6dgC.js";import"./types-Bht9R2B7.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C273z-X2.js";import"./index-u_bsmvqB.js";import"./index-BfRBpH0q.js";import"./RechartsWrapper-8JRUcZyg.js";import"./index-DZnZyv4Y.js";import"./fillDefinitions-CiWN9NlX.js";import"./CartesianChart-CglVpfIB.js";import"./chartDataContext-krev5TFL.js";import"./CategoricalChart-D2js4yPE.js";import"./Symbols-Xee4xetd.js";import"./symbol-DaUgGUZM.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C2Od05qo.js";import"./Rectangle-5i3H5D3l.js";import"./useAnimationId-Did7KwJ3.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BzamCSKz.js";import"./tooltipContext-DCqe3ZGl.js";import"./ErrorBarContext-Cg0GPlln.js";import"./activeStyles-Co4xid9S.js";import"./SetGraphicalItem-D9iXrNQj.js";import"./getZIndexFromUnknown-CJPbAN2R.js";import"./useEffectiveDataKey-BD_ET-sv.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
