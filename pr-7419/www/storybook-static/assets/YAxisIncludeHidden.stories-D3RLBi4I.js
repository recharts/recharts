import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-B-9xuW-m.js";import{A as h,j as i}from"./zIndexSlice-Dai-XJdE.js";import{n as e,t as o}from"./Legend-DYhjwkXx.js";import{n as s,t as c}from"./Bar-VXnf_gPm.js";import{n as l,t as u}from"./XAxis-D6N-L2CK.js";import{n as d,t as f}from"./YAxis-0R5m2stv.js";import{n as p,t as m}from"./ComposedChart-BScV_sWq.js";import{r,t as g}from"./Page-C-AoOFnq.js";import{n as _,t as v}from"./utils-CM7sTEwt.js";import{n as y,t as b}from"./YAxisArgs-xsDt9_Xm.js";var x,S,C,w;function T(){return(T=n((()=>{x=a(t()),p(),l(),s(),i(),d(),e(),g(),_(),y(),S={component:f,argTypes:b,title:`Examples/cartesian/YAxis/WithIncludeHidden`},C={render:()=>{let a=Object.keys(r[0]),[n,t]=x.useState(a);return x.createElement(x.Fragment,null,x.createElement(`h4`,null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),x.createElement(h,{width:`100%`,height:500},x.createElement(m,{data:r},x.createElement(u,{dataKey:`name`,scale:`band`}),x.createElement(f,{includeHidden:!0}),x.createElement(o,{onClick:a=>{let n=a.dataKey;t(a=>a.includes(n)?a.filter(a=>a!==n):[...a,n])}}),x.createElement(c,{dataKey:`pv`,fill:`blue`,hide:!n.includes(`pv`)}),x.createElement(c,{dataKey:`amt`,fill:`green`,hide:!n.includes(`amt`)}))))},args:v(b)},w=[`WithIncludeHidden`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}}})))()}T();export{C as WithIncludeHidden,w as __namedExportsOrder,S as default};