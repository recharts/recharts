import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./react-Cv1snl0U.js";import{A as r,j as i}from"./zIndexSlice-DECwv2gX.js";import{r as a}from"./react-dom-9WDeNbrN.js";import{n as ee,t as te}from"./Legend-CLrHeukz.js";import{i as ne,n as re,r as ie,t as o}from"./Tooltip-afXEHd15.js";import{n as ae,t as oe}from"./RadialBar-nnHIE8Q_.js";import{n as se,t as ce}from"./CartesianGrid-vAK1CF8V.js";import{n as le,t as s}from"./Line-lAbNQeEs.js";import{n as ue,t as de}from"./Area-BPgWtGup.js";import{n as et,t as c}from"./Bar-CeWr8i1q.js";import{n as tt,t as l}from"./XAxis-DrmEKYus.js";import{n as nt,t as u}from"./YAxis-bvaBsYxH.js";import{n as rt,t as d}from"./LineChart-DSsWdakG.js";import{n as it,t as f}from"./BarChart-D8tlR7XR.js";import{n as at,t as ot}from"./RadialBarChart-B44F2y8B.js";import{n as st,t as p}from"./ComposedChart-ByIoKOxF.js";import{r as m,t as ct}from"./Page-D0Qqgs0_.js";import{n as lt,t as h}from"./utils-CtSwg1bo.js";import{n as ut,t as g}from"./TooltipArgs-B9XksXn5.js";function*dt(e){let t=2**16+1,n=e;for(n>0&&n<1&&(n=Math.round(n*1e3));n<0;)n+=t;for(;;)n=(75*n+74)%t,yield Math.round(n)}function en(e,t,n){return e.next().value%(n-t)+t}function tn(e,t){let n=[],r=dt(t);for(let t=0;t<e;t++)n.push({label:`Iter: ${t}`,x:en(r,100,300),y:en(r,400,800),z:en(r,1e3,2e3)});return n}function nn(){return(nn=t((()=>{})))()}function _(){return(_=t((()=>{n()})))()}function rn(){return(rn=t((()=>{n(),_()})))()}function v(){return(v=t((()=>{n()})))()}function y(){return(y=t((()=>{n()})))()}function b(){return(b=t((()=>{n(),y()})))()}function an(){return(an=t((()=>{n(),v(),b()})))()}function on(){return(on=t((()=>{n(),v(),b(),_()})))()}function sn(){return(sn=t((()=>{n(),v(),b(),_()})))()}function x(){return(x=t((()=>{n(),y()})))()}function cn(){return(cn=t((()=>{n(),x(),_()})))()}function ln(){return(ln=t((()=>{n(),x(),_()})))()}function un(){return(un=t((()=>{n(),x(),_()})))()}function dn(){return(dn=t((()=>{n(),y(),_()})))()}function S(){return(S=t((()=>{n()})))()}function C(){return(C=t((()=>{e(n(),1).createContext(null)})))()}function w(){return(w=t((()=>{n()})))()}function T(){return(T=t((()=>{n()})))()}var E;function D(){return(D=t((()=>{(E=e(n(),1)).memo(function({onClick:e,onMouseMove:t,onMouseLeave:n,onMouseDown:r,onMouseUp:i,onMouseEnter:a,pointerEvents:ee=`none`,fill:te=`transparent`,cursor:ne}){return E.createElement(E.Fragment,null,E.createElement(`rect`,{x:0,y:0,width:`100%`,height:`100%`,fill:te,style:{pointerEvents:ee,cursor:ne},onClick:e,onMouseMove:t,onMouseLeave:n,onMouseDown:r,onMouseUp:i,onMouseEnter:a}))})})))()}function O(){return(O=t((()=>{n()})))()}function k(){return(k=t((()=>{n()})))()}function er(){return(er=t((()=>{n()})))()}function tr(){return(tr=t((()=>{n()})))()}function A(){return(A=t((()=>{n()})))()}function nr(){return(nr=t((()=>{n()})))()}function rr(){return(rr=t((()=>{n()})))()}function ir(){return(ir=t((()=>{n(),D(),O(),k(),er(),tr(),A(),nr(),rr(),T()})))()}var ar;function or(){return(or=t((()=>{n(),ar={padding:`4px 8px`,fontSize:`11px`,cursor:`pointer`,border:`1px solid var(--rd-border, #ccc)`,borderRadius:`3px`,background:`var(--rd-surface, #fff)`,color:`var(--rd-text, inherit)`},{...ar}})))()}function sr(){return(sr=t((()=>{w(),T(),D(),O(),k(),er(),tr(),A(),nr(),rr(),ir(),or()})))()}function cr(){return(cr=t((()=>{n(),a(),C(),sr()})))()}function lr(){return(lr=t((()=>{n(),x(),_()})))()}function ur(){return(ur=t((()=>{n(),x(),_()})))()}function dr(){return(dr=t((()=>{n(),_(),y()})))()}function ei(){return(ei=t((()=>{n(),_(),b()})))()}function ti(){return(ti=t((()=>{n(),_(),y()})))()}function ni(){return(ni=t((()=>{n(),_(),y()})))()}function ri(){return(ri=t((()=>{n(),a(),rn(),an(),on(),sn(),cn(),ln(),un(),dn(),S(),C(),cr(),lr(),ur(),dr(),ei(),ti(),ni()})))()}function ii(){return(ii=t((()=>{n()})))()}function ai(){return(ai=t((()=>{nn(),ri(),cr(),C(),w(),D(),ii(),S()})))()}var j,M,oi,si,N,ci,li,P,F,I,L,R,ui,di,z,B,ea,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,ta;function na(){return(na=t((()=>{j=e(n()),ai(),ct(),ue(),et(),it(),se(),st(),ne(),ee(),le(),rt(),ae(),at(),i(),re(),tt(),nt(),lt(),ut(),{expect:M,fireEvent:oi,userEvent:si,waitFor:N,within:ci}=__STORYBOOK_MODULE_TEST__,li={argTypes:g,component:o},P={render:e=>j.createElement(r,{width:`100%`,height:400},j.createElement(p,{data:m},j.createElement(l,{dataKey:`name`}),j.createElement(u,null),j.createElement(o,e),j.createElement(s,{dataKey:`uv`})))},F={...P,args:{...h(g),active:!0}},I={render:e=>j.createElement(d,{width:500,height:300,data:m,accessibilityLayer:!0,margin:{top:5,right:5,bottom:5,left:0}},j.createElement(ce,{stroke:`#eee`,strokeDasharray:`5 5`}),j.createElement(l,{dataKey:`name`}),j.createElement(u,null),j.createElement(o,e),j.createElement(s,{type:`monotone`,dataKey:`uv`,stroke:`#8884d8`}),j.createElement(s,{type:`monotone`,dataKey:`pv`,stroke:`#82ca9d`})),args:{...h(g),defaultIndex:2}},L={render:e=>{let[t,n]=j.useState(!1),[i,a]=j.useState({}),ee=e=>(!t&&e.payload&&e.payload.length>0&&e.coordinate.x!==i.x&&a({payload:e.payload,x:e.coordinate.x,label:e.label}),j.createElement(ie,{...e,payload:e.tooltipData.payload??e.payload,label:e.tooltipData.label??e.label}));return j.createElement(r,{width:`100%`,height:500},j.createElement(p,{data:m,onClick:()=>{n(!t)}},j.createElement(o,{...e,position:{y:0,x:i.x},content:j.createElement(ee,{tooltipData:i})}),j.createElement(s,{dataKey:`uv`}),j.createElement(c,{dataKey:`pv`})))},description:`This example shows how to lock the tooltip to a specific position. Click on the chart to show fix the Tooltip.`,args:{...h(g)}},R={render:e=>{let[t,n]=j.useState(1.2),i=j.useCallback(()=>n(e=>e+.1),[]),a=j.useCallback(()=>n(e=>e-.1),[]);return j.createElement(`div`,{style:{width:`100%`}},j.createElement(`h2`,null,`No transform: scale`),j.createElement(`div`,{style:{display:`flex`}},j.createElement(r,{width:`100%`,height:200},j.createElement(p,{data:m},j.createElement(l,{dataKey:`name`}),j.createElement(o,null),j.createElement(s,{dataKey:`uv`}),j.createElement(c,{dataKey:`pv`})))),j.createElement(`h2`,null,`Parent container`,` <div style={{transform: scale(${t})}}> ...`),j.createElement(`button`,{type:`button`,onClick:i},`Zoom In`),j.createElement(`button`,{type:`button`,onClick:a},`Zoom Out`),j.createElement(`div`,{style:{transform:`scale(${t})`,transformOrigin:`50% 0`}},j.createElement(r,{width:`100%`,height:200},j.createElement(p,{data:m},j.createElement(l,{dataKey:`name`}),j.createElement(s,{dataKey:`uv`}),j.createElement(c,{dataKey:`pv`}),j.createElement(o,e)))))},description:`This example shows if Tooltip is shown correctly when parent component use transform:scale styling`,args:{...h(g)}},ui=[{category:`A`,value:.2},{category:`B`,value:.3},{category:`C`,value:.5},{category:`D`,value:.6},{category:`E`,value:.7},{category:`F`,value:.4}],di=[{category:`A`,value:null},{category:`B`,value:null},{category:`C`,value:null},{category:`D`,value:.2},{category:`E`,value:.4},{category:`F`,value:.6}],z={render:e=>j.createElement(r,{width:`100%`,height:500},j.createElement(p,{data:ui},j.createElement(l,{dataKey:`category`,type:`category`,allowDuplicatedCategory:!1}),j.createElement(u,{dataKey:`value`}),j.createElement(o,e),j.createElement(de,{dataKey:`value`}),j.createElement(s,{dataKey:`value`,data:di}))),args:{...h(g)}},B={...P,args:{...h(g),trigger:`click`}},ea=({active:e,payload:t})=>j.createElement(`div`,{style:{backgroundColor:`#5b63ffe7`,padding:`10px`,borderRadius:`10px`,boxShadow:`1px 2px 10px -2px #7873ffb1`,visibility:e?`visible`:`hidden`}},t?.map(e=>j.createElement(`p`,{key:e.name,style:{borderStyle:`solid 1px`,fontSize:`13px`,fontWeight:`600`,fontFamily:`sans-serif`,color:`#fff`}},`${e.name} : ${e.value}`))),V={...P,args:{...h(g),content:j.createElement(ea,null),trigger:`hover`}},H={render:e=>{let[t,n]=[600,300];return j.createElement(r,{width:`100%`,height:n},j.createElement(p,{width:t,height:n,margin:{top:20,right:20,bottom:20,left:20},data:tn(1e3,334058656)},j.createElement(o,e),j.createElement(s,{dataKey:`x`}),j.createElement(s,{dataKey:`y`}),j.createElement(s,{dataKey:`z`})))},args:{...h(g)}},U={render:e=>{let[t,n]=[600,300];return j.createElement(r,{width:`100%`,height:n},j.createElement(p,{width:t,height:n,margin:{top:20,right:20,bottom:20,left:20},data:m},j.createElement(o,e),j.createElement(s,{dataKey:`uv`}),j.createElement(s,{dataKey:`pv`,hide:!0})))},args:{...h(g),includeHidden:!0}},W={render:e=>j.createElement(r,{width:`100%`,height:400},j.createElement(f,{data:m},j.createElement(c,{dataKey:`uv`,fill:`green`}),j.createElement(c,{dataKey:`pv`,fill:`red`}),j.createElement(o,e))),args:{...h(g),shared:!1,defaultIndex:2,active:!0}},G={render:e=>j.createElement(r,{width:`100%`,height:400},j.createElement(ot,{data:m},j.createElement(oe,{dataKey:`uv`,fill:`green`}),j.createElement(oe,{dataKey:`pv`,fill:`red`}),j.createElement(o,e))),args:{...h(g),shared:!1,defaultIndex:2,active:!0}},K={render:e=>j.createElement(d,{width:`100%`,height:50,responsive:!0,data:m},j.createElement(o,e),j.createElement(s,{dataKey:`uv`,fill:`green`}),j.createElement(s,{dataKey:`pv`,fill:`red`}),j.createElement(s,{dataKey:`amt`,fill:`amt`})),args:{...h(g),defaultIndex:2,active:!0}},q={render:e=>{let[t,n]=j.useState(null);return j.createElement(j.Fragment,null,j.createElement(r,{width:`100%`,height:400},j.createElement(d,{data:m},t&&j.createElement(o,{...e,portal:t}),j.createElement(s,{dataKey:`uv`,fill:`green`}),j.createElement(s,{dataKey:`pv`,fill:`red`}))),j.createElement(`div`,{ref:e=>{t==null&&e!=null&&n(e)}},j.createElement(`p`,null,`Inspect the resulting HTML to see that the Tooltip element is rendered according to the portal ref.`),j.createElement(`p`,null,`You now control the container the Tooltip renders in, as well as style attributes such as width, height, etc. Those can be managed via the Tooltip wrapperStyle prop.`)))},args:{...h(g),wrapperStyle:{width:`25%`,marginLeft:10},defaultIndex:3,active:!0}},J=[{Triggers:10,date:`Jan 1, 2025`},{Triggers:10,date:`Feb 28, 2025`}],Y={render:e=>{let[,t]=j.useState(!0);return j.createElement(`div`,null,j.createElement(`div`,{style:{height:2e3,width:300}},j.createElement(`p`,null,`There is a chart here; scroll down`)),j.createElement(`div`,{style:{height:250,width:300}},j.createElement(`button`,{type:`button`,onClick:()=>t(e=>!e)},`set random unused state`),j.createElement(r,null,j.createElement(d,{data:J,style:{border:`1px solid black`}},j.createElement(o,e),j.createElement(s,{dataKey:`Triggers`})))))},args:{...h(g)}},X={render:e=>{let[,t]=j.useState(!0);return j.createElement(`div`,null,j.createElement(`div`,{style:{height:2e3,width:300}},j.createElement(`p`,null,`There is a chart here; scroll down`)),j.createElement(`div`,{style:{height:250,width:300}},j.createElement(`button`,{type:`button`,onClick:()=>t(e=>!e)},`set random unused state`),j.createElement(r,null,j.createElement(f,{data:J,style:{border:`1px solid black`}},j.createElement(c,{dataKey:`Triggers`}),j.createElement(o,e)))))},args:{...h(g),shared:!1}},Z={render:e=>j.createElement(`div`,{style:{display:`grid`,gridTemplateColumns:`auto 1fr`}},j.createElement(`div`,{style:{width:`200px`}}),j.createElement(`div`,{style:{position:`relative`}},j.createElement(f,{width:730,height:250,data:m},j.createElement(ce,{strokeDasharray:`3 3`}),j.createElement(l,{dataKey:`name`}),j.createElement(u,null),j.createElement(o,e),j.createElement(te,null),j.createElement(c,{dataKey:`pv`,fill:`#8884d8`}),j.createElement(c,{dataKey:`uv`,fill:`#82ca9d`})))),args:{...h(g),cursor:!1}},Q={render:e=>j.createElement(r,{width:`100%`,height:400},j.createElement(p,{data:m},j.createElement(l,{dataKey:`name`}),j.createElement(u,null),j.createElement(s,{dataKey:`uv`}),j.createElement(o,e))),args:{...h(g),offset:-50,wrapperStyle:{width:100}}},$={render:e=>{let[t,n]=j.useState(800);return j.createElement(`div`,null,j.createElement(`p`,null,`Hover the last bar, move the mouse out of the chart, then click "Shrink". The scroll container must not get a horizontal scrollbar. See https://github.com/recharts/recharts/issues/8263`),j.createElement(`button`,{type:`button`,onClick:()=>n(300)},`Shrink`),j.createElement(`button`,{type:`button`,onClick:()=>n(800)},`Grow`),j.createElement(`div`,{"data-testid":`scroll-container`,style:{width:t,overflowX:`auto`,border:`1px solid black`}},j.createElement(f,{responsive:!0,width:`100%`,height:300,data:m},j.createElement(l,{dataKey:`name`}),j.createElement(u,null),j.createElement(o,e),j.createElement(c,{dataKey:`uv`,fill:`#8884d8`}))))},args:{...h(g),isAnimationActive:!1},play:async({canvasElement:e})=>{let t=ci(e),n=t.getByTestId(`scroll-container`),r=n.querySelector(`.recharts-wrapper`),i=n.querySelector(`.recharts-tooltip-wrapper`);if(!(r instanceof HTMLElement)||!(i instanceof HTMLElement))throw Error(`Chart did not render`);let a=r.getBoundingClientRect();oi.mouseMove(r,{clientX:a.right-10,clientY:a.top+a.height/2}),await N(()=>M(i).toBeVisible()),oi.mouseOut(r,{relatedTarget:e}),await N(()=>M(i).not.toBeVisible()),await si.click(t.getByRole(`button`,{name:`Shrink`})),await N(()=>M(r.getBoundingClientRect().width).toBeLessThan(a.width)),await N(()=>M(n.scrollWidth).toBe(n.clientWidth))}},ta=[`ActiveTooltip`,`SettingTooltipIndex`,`LockedByClick`,`CssScaledParent`,`SeparateDataSetsForChart`,`TriggerTooltipByClick`,`CustomContentExample`,`LargeDataArray`,`IncludeHidden`,`SharedTooltipInBarChart`,`SharedTooltipInRadialBarChart`,`TallTooltipInNarrowChart`,`TooltipWithPortal`,`RechartsAlphaTooltipBug5516Repro`,`RechartsAlphaTooltipBug5516ReproButWithItemBasedTooltip`,`RechartsTooltipBug5542Repro`,`TooltipWithNegativeOffset`,`TooltipStaleCoordinateAfterShrinkBug8263Repro`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  ...SimpleTooltipStory,
  args: {
    ...getStoryArgsFromArgsTypesObject(TooltipArgs),
    active: true
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => <LineChart width={500} height={300} data={pageData} accessibilityLayer margin={{
    top: 5,
    right: 5,
    bottom: 5,
    left: 0
  }}>
      <CartesianGrid stroke="#eee" strokeDasharray="5 5" />
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip {...args} />
      <Line type="monotone" dataKey="uv" stroke="#8884d8" />
      <Line type="monotone" dataKey="pv" stroke="#82ca9d" />
    </LineChart>,
  args: {
    ...getStoryArgsFromArgsTypesObject(TooltipArgs),
    defaultIndex: 2
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    const [isLocked, setIsLocked] = React.useState(false);
    // The TooltipData contains the payload, the label and the x position of the tooltip.
    // Their update is interrupted by the click event, so we need to store them in a state.
    const [tooltipData, setTooltipData] = React.useState<{
      payload?: unknown[];
      label?: string;
      x?: number;
    }>({});

    // A custom Tooltip that updates the payload of the tooltip if the
    // chart is locked, and either way always renders using the normal Tooltip.
    const CustomTooltip = (props: any) => {
      // If the chart is locked, and the payload is not empty, and the
      // x position of the tooltip has changed, update the tooltipData.
      if (!isLocked && props.payload && props.payload.length > 0 && props.coordinate.x !== tooltipData.x) {
        setTooltipData({
          payload: props.payload,
          x: props.coordinate.x,
          label: props.label
        });
      }
      return <DefaultTooltipContent {...props} payload={props.tooltipData.payload ?? props.payload} label={props.tooltipData.label ?? props.label} />;
    };
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData}
      // Clicking the chart locks the tooltip to the current position, and fixes its content.
      onClick={() => {
        setIsLocked(!isLocked);
      }}>
          <Tooltip {...args} position={{
          y: 0,
          x: tooltipData.x
        }} // The y position fixes the Tooltip to the top of the chart.
        content={<CustomTooltip tooltipData={tooltipData} />} />
          <Line dataKey="uv" />
          <Bar dataKey="pv" />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  description: 'This example shows how to lock the tooltip to a specific position. Click on the chart to show fix the Tooltip.',
  args: {
    ...getStoryArgsFromArgsTypesObject(TooltipArgs)
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    const [scale, setScale] = useState(1.2);
    const handleZoomIn = useCallback(() => setScale(s => s + 0.1), []);
    const handleZoomOut = useCallback(() => setScale(s => s - 0.1), []);
    return <div style={{
      width: '100%'
    }}>
        <h2>No transform: scale</h2>
        <div style={{
        display: 'flex'
      }}>
          <ResponsiveContainer width="100%" height={200}>
            <ComposedChart data={pageData}>
              <XAxis dataKey="name" />
              <Tooltip />
              <Line dataKey="uv" />
              <Bar dataKey="pv" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <h2>
          Parent container
          {\` <div style={{transform: scale(\${scale})}}> ...\`}
        </h2>
        <button type="button" onClick={handleZoomIn}>
          Zoom In
        </button>
        <button type="button" onClick={handleZoomOut}>
          Zoom Out
        </button>
        <div style={{
        transform: \`scale(\${scale})\`,
        transformOrigin: '50% 0'
      }}>
          <ResponsiveContainer width="100%" height={200}>
            <ComposedChart data={pageData}>
              <XAxis dataKey="name" />
              <Line dataKey="uv" />
              <Bar dataKey="pv" />
              <Tooltip {...args} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>;
  },
  description: 'This example shows if Tooltip is shown correctly when parent component use transform:scale styling',
  args: {
    ...getStoryArgsFromArgsTypesObject(TooltipArgs)
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={areaData}>
          <XAxis dataKey="category" type="category" allowDuplicatedCategory={false} />
          <YAxis dataKey="value" />
          <Tooltip {...args} />
          <Area dataKey="value" />
          <Line dataKey="value" data={lineData} />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(TooltipArgs)
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  ...SimpleTooltipStory,
  args: {
    ...getStoryArgsFromArgsTypesObject(TooltipArgs),
    trigger: 'click'
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  ...SimpleTooltipStory,
  args: {
    ...getStoryArgsFromArgsTypesObject(TooltipArgs),
    content: <CustomContent />,
    trigger: 'hover'
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    const [surfaceWidth, surfaceHeight] = [600, 300];
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={generateMockData(1000, 334058656)}>
          <Tooltip {...args} />
          <Line dataKey="x" />
          <Line dataKey="y" />
          <Line dataKey="z" />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(TooltipArgs)
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    const [surfaceWidth, surfaceHeight] = [600, 300];
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={pageData}>
          <Tooltip {...args} />
          <Line dataKey="uv" />
          <Line dataKey="pv" hide />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(TooltipArgs),
    includeHidden: true
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <ResponsiveContainer width="100%" height={400}>
        <BarChart data={pageData}>
          <Bar dataKey="uv" fill="green" />
          <Bar dataKey="pv" fill="red" />
          <Tooltip {...args} />
        </BarChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(TooltipArgs),
    shared: false,
    defaultIndex: 2,
    active: true
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <ResponsiveContainer width="100%" height={400}>
        <RadialBarChart data={pageData}>
          <RadialBar dataKey="uv" fill="green" />
          <RadialBar dataKey="pv" fill="red" />
          <Tooltip {...args} />
        </RadialBarChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(TooltipArgs),
    shared: false,
    defaultIndex: 2,
    active: true
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <LineChart width="100%" height={50} responsive data={pageData}>
        <Tooltip {...args} />
        <Line dataKey="uv" fill="green" />
        <Line dataKey="pv" fill="red" />
        <Line dataKey="amt" fill="amt" />
      </LineChart>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(TooltipArgs),
    defaultIndex: 2,
    active: true
  }
}`,...K.parameters?.docs?.source},description:{story:`https://github.com/recharts/recharts/issues/2458

Tooltip that's taller than the chart itself should not clip.
It should instead overflow the chart.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    const [portalRef, setPortalRef] = useState<HTMLElement | null>(null);
    return <>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={pageData}>
            {portalRef && <Tooltip {...args} portal={portalRef} />}
            <Line dataKey="uv" fill="green" />
            <Line dataKey="pv" fill="red" />
          </LineChart>
        </ResponsiveContainer>
        <div ref={node => {
        if (portalRef == null && node != null) {
          setPortalRef(node);
        }
      }}>
          <p>Inspect the resulting HTML to see that the Tooltip element is rendered according to the portal ref.</p>
          <p>
            You now control the container the Tooltip renders in, as well as style attributes such as width, height,
            etc. Those can be managed via the Tooltip wrapperStyle prop.
          </p>
          {/* The Tooltip will render here */}
        </div>
      </>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(TooltipArgs),
    wrapperStyle: {
      width: '25%',
      marginLeft: 10
    },
    defaultIndex: 3,
    active: true
  }
}`,...q.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    const [, setRandomUnusedState] = useState(true);
    return <div>
        <div style={{
        height: 2000,
        width: 300
      }}>
          <p>There is a chart here; scroll down</p>
        </div>
        <div style={{
        height: 250,
        width: 300
      }}>
          <button type="button" onClick={() => setRandomUnusedState(v => !v)}>
            set random unused state
          </button>
          <ResponsiveContainer>
            <LineChart data={d1} style={{
            border: '1px solid black'
          }}>
              <Tooltip {...args} />
              <Line dataKey="Triggers" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(TooltipArgs)
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    const [, setRandomUnusedState] = useState(true);
    return <div>
        <div style={{
        height: 2000,
        width: 300
      }}>
          <p>There is a chart here; scroll down</p>
        </div>
        <div style={{
        height: 250,
        width: 300
      }}>
          <button type="button" onClick={() => setRandomUnusedState(v => !v)}>
            set random unused state
          </button>
          <ResponsiveContainer>
            <BarChart data={d1} style={{
            border: '1px solid black'
          }}>
              <Bar dataKey="Triggers" />
              <Tooltip {...args} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(TooltipArgs),
    shared: false
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <div style={{
      display: 'grid',
      gridTemplateColumns: 'auto 1fr'
    }}>
        <div style={{
        width: '200px'
      }} />
        <div style={{
        position: 'relative'
      }}>
          <BarChart width={730} height={250} data={pageData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip {...args} />
            <Legend />
            <Bar dataKey="pv" fill="#8884d8" />
            <Bar dataKey="uv" fill="#82ca9d" />
          </BarChart>
        </div>
      </div>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(TooltipArgs),
    cursor: false
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={pageData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Line dataKey="uv" />
          <Tooltip {...args} />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(TooltipArgs),
    offset: -50,
    wrapperStyle: {
      width: 100
    }
  }
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    const [width, setWidth] = useState(800);
    return <div>
        <p>
          Hover the last bar, move the mouse out of the chart, then click &quot;Shrink&quot;. The scroll container must
          not get a horizontal scrollbar. See https://github.com/recharts/recharts/issues/8263
        </p>
        <button type="button" onClick={() => setWidth(300)}>
          Shrink
        </button>
        <button type="button" onClick={() => setWidth(800)}>
          Grow
        </button>
        <div data-testid="scroll-container" style={{
        width,
        overflowX: 'auto',
        border: '1px solid black'
      }}>
          <BarChart responsive width="100%" height={300} data={pageData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip {...args} />
            <Bar dataKey="uv" fill="#8884d8" />
          </BarChart>
        </div>
      </div>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(TooltipArgs),
    isAnimationActive: false
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const canvas = within(canvasElement);
    const scrollContainer = canvas.getByTestId('scroll-container');
    const wrapper = scrollContainer.querySelector('.recharts-wrapper');
    const tooltip = scrollContainer.querySelector('.recharts-tooltip-wrapper');
    if (!(wrapper instanceof HTMLElement) || !(tooltip instanceof HTMLElement)) {
      throw new Error('Chart did not render');
    }
    const rect = wrapper.getBoundingClientRect();
    fireEvent.mouseMove(wrapper, {
      clientX: rect.right - 10,
      clientY: rect.top + rect.height / 2
    });
    await waitFor(() => expect(tooltip).toBeVisible());
    fireEvent.mouseOut(wrapper, {
      relatedTarget: canvasElement
    });
    await waitFor(() => expect(tooltip).not.toBeVisible());
    await userEvent.click(canvas.getByRole('button', {
      name: 'Shrink'
    }));
    await waitFor(() => expect(wrapper.getBoundingClientRect().width).toBeLessThan(rect.width));
    await waitFor(() => expect(scrollContainer.scrollWidth).toBe(scrollContainer.clientWidth));
  }
}`,...$.parameters?.docs?.source}}}})))()}na();export{F as ActiveTooltip,R as CssScaledParent,V as CustomContentExample,U as IncludeHidden,H as LargeDataArray,L as LockedByClick,Y as RechartsAlphaTooltipBug5516Repro,X as RechartsAlphaTooltipBug5516ReproButWithItemBasedTooltip,Z as RechartsTooltipBug5542Repro,z as SeparateDataSetsForChart,I as SettingTooltipIndex,W as SharedTooltipInBarChart,G as SharedTooltipInRadialBarChart,K as TallTooltipInNarrowChart,$ as TooltipStaleCoordinateAfterShrinkBug8263Repro,Q as TooltipWithNegativeOffset,q as TooltipWithPortal,B as TriggerTooltipByClick,ta as __namedExportsOrder,li as default};