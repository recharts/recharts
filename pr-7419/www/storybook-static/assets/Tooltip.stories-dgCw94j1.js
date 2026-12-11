import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./react-Cy3i2hGB.js";import{A as r,j as i}from"./zIndexSlice-CJbRlVJ1.js";import{r as a}from"./react-dom-DofTGN-1.js";import{n as o,t as ee}from"./Legend-BnTkmP0V.js";import{i as te,n as ne,r as re,t as s}from"./Tooltip-CDTx4W1P.js";import{n as ie,t as ae}from"./RadialBar-CnG12yJA.js";import{n as oe,t as se}from"./CartesianGrid-DSaogkQt.js";import{n as ce,t as c}from"./Line-L467BfKw.js";import{n as le,t as ue}from"./Area-Cff5_HNW.js";import{n as de,t as l}from"./Bar-D4KQiqCy.js";import{n as fe,t as u}from"./XAxis-Cx-Upl3Z.js";import{n as pe,t as d}from"./YAxis-D1QbGgk1.js";import{n as me,t as f}from"./LineChart-Cmp9unZT.js";import{n as he,t as p}from"./BarChart-BmUxxh_l.js";import{n as ge,t as _e}from"./RadialBarChart-CLLsqg3I.js";import{n as ve,t as m}from"./ComposedChart-DSDWEHpH.js";import{r as h,t as ye}from"./Page-D0Qqgs0_.js";import{n as be,t as g}from"./utils-CtSwg1bo.js";import{n as xe,t as _}from"./TooltipArgs-B9XksXn5.js";function*Se(e){let t=2**16+1,n=e;for(n>0&&n<1&&(n=Math.round(n*1e3));n<0;)n+=t;for(;;)n=(75*n+74)%t,yield Math.round(n)}function Ce(e,t,n){return e.next().value%(n-t)+t}function we(e,t){let n=[],r=Se(t);for(let t=0;t<e;t++)n.push({label:`Iter: ${t}`,x:Ce(r,100,300),y:Ce(r,400,800),z:Ce(r,1e3,2e3)});return n}function Te(){return(Te=t((()=>{})))()}function v(){return(v=t((()=>{n()})))()}function Ee(){return(Ee=t((()=>{n(),v()})))()}function y(){return(y=t((()=>{n()})))()}function b(){return(b=t((()=>{n()})))()}function x(){return(x=t((()=>{n(),b()})))()}function De(){return(De=t((()=>{n(),y(),x()})))()}function Oe(){return(Oe=t((()=>{n(),y(),x(),v()})))()}function ke(){return(ke=t((()=>{n(),y(),x(),v()})))()}function S(){return(S=t((()=>{n(),b()})))()}function Ae(){return(Ae=t((()=>{n(),S(),v()})))()}function je(){return(je=t((()=>{n(),S(),v()})))()}function Me(){return(Me=t((()=>{n(),S(),v()})))()}function Ne(){return(Ne=t((()=>{n(),b(),v()})))()}function Pe(){return(Pe=t((()=>{n()})))()}var Fe;function C(){return(C=t((()=>{Fe=e(n(),1),(0,Fe.createContext)(null)})))()}function Ie(){return(Ie=t((()=>{n()})))()}function Le(){return(Le=t((()=>{n()})))()}var w;function T(){return(T=t((()=>{w=e(n(),1),w.memo(function({onClick:e,onMouseMove:t,onMouseLeave:n,onMouseDown:r,onMouseUp:i,onMouseEnter:a,pointerEvents:o=`none`,fill:ee=`transparent`,cursor:te}){return w.createElement(w.Fragment,null,w.createElement(`rect`,{x:0,y:0,width:`100%`,height:`100%`,fill:ee,style:{pointerEvents:o,cursor:te},onClick:e,onMouseMove:t,onMouseLeave:n,onMouseDown:r,onMouseUp:i,onMouseEnter:a}))})})))()}function Re(){return(Re=t((()=>{n()})))()}function ze(){return(ze=t((()=>{n()})))()}function Be(){return(Be=t((()=>{n()})))()}function E(){return(E=t((()=>{n()})))()}function D(){return(D=t((()=>{n()})))()}function O(){return(O=t((()=>{n()})))()}function k(){return(k=t((()=>{n()})))()}function Ve(){return(Ve=t((()=>{n(),T(),Re(),ze(),Be(),E(),D(),O(),k(),Le()})))()}var He;function Ue(){return(Ue=t((()=>{n(),He={padding:`4px 8px`,fontSize:`11px`,cursor:`pointer`,border:`1px solid var(--rd-border, #ccc)`,borderRadius:`3px`,background:`var(--rd-surface, #fff)`,color:`var(--rd-text, inherit)`},{...He}})))()}function We(){return(We=t((()=>{Ie(),Le(),T(),Re(),ze(),Be(),E(),D(),O(),k(),Ve(),Ue()})))()}function A(){return(A=t((()=>{n(),a(),C(),We()})))()}function Ge(){return(Ge=t((()=>{n(),S(),v()})))()}function Ke(){return(Ke=t((()=>{n(),S(),v()})))()}function qe(){return(qe=t((()=>{n(),v(),b()})))()}function Je(){return(Je=t((()=>{n(),v(),x()})))()}function Ye(){return(Ye=t((()=>{n(),v(),b()})))()}function Xe(){return(Xe=t((()=>{n(),v(),b()})))()}function Ze(){return(Ze=t((()=>{n(),a(),Ee(),De(),Oe(),ke(),Ae(),je(),Me(),Ne(),Pe(),C(),A(),Ge(),Ke(),qe(),Je(),Ye(),Xe()})))()}function Qe(){return(Qe=t((()=>{n()})))()}function $e(){return($e=t((()=>{Te(),Ze(),A(),C(),Ie(),T(),Qe(),Pe()})))()}var j,M,N,et,P,tt,nt,F,I,L,R,z,rt,it,B,V,at,H,U,W,G,K,q,J,ot,Y,X,Z,Q,$,st;function ct(){return(ct=t((()=>{j=e(n()),$e(),ye(),le(),de(),he(),oe(),ve(),te(),o(),ce(),me(),ie(),ge(),i(),ne(),fe(),pe(),be(),xe(),{expect:M,fireEvent:N,userEvent:et,waitFor:P,within:tt}=__STORYBOOK_MODULE_TEST__,nt={argTypes:_,component:s},F={render:e=>j.createElement(r,{width:`100%`,height:400},j.createElement(m,{data:h},j.createElement(u,{dataKey:`name`}),j.createElement(d,null),j.createElement(s,e),j.createElement(c,{dataKey:`uv`})))},I={...F,args:{...g(_),active:!0}},L={render:e=>j.createElement(f,{width:500,height:300,data:h,accessibilityLayer:!0,margin:{top:5,right:5,bottom:5,left:0}},j.createElement(se,{stroke:`#eee`,strokeDasharray:`5 5`}),j.createElement(u,{dataKey:`name`}),j.createElement(d,null),j.createElement(s,e),j.createElement(c,{type:`monotone`,dataKey:`uv`,stroke:`#8884d8`}),j.createElement(c,{type:`monotone`,dataKey:`pv`,stroke:`#82ca9d`})),args:{...g(_),defaultIndex:2}},R={render:e=>{let[t,n]=j.useState(!1),[i,a]=j.useState({}),o=e=>(!t&&e.payload&&e.payload.length>0&&e.coordinate.x!==i.x&&a({payload:e.payload,x:e.coordinate.x,label:e.label}),j.createElement(re,{...e,payload:e.tooltipData.payload??e.payload,label:e.tooltipData.label??e.label}));return j.createElement(r,{width:`100%`,height:500},j.createElement(m,{data:h,onClick:()=>{n(!t)}},j.createElement(s,{...e,position:{y:0,x:i.x},content:j.createElement(o,{tooltipData:i})}),j.createElement(c,{dataKey:`uv`}),j.createElement(l,{dataKey:`pv`})))},description:`This example shows how to lock the tooltip to a specific position. Click on the chart to show fix the Tooltip.`,args:{...g(_)}},z={render:e=>{let[t,n]=(0,j.useState)(1.2),i=(0,j.useCallback)(()=>n(e=>e+.1),[]),a=(0,j.useCallback)(()=>n(e=>e-.1),[]);return j.createElement(`div`,{style:{width:`100%`}},j.createElement(`h2`,null,`No transform: scale`),j.createElement(`div`,{style:{display:`flex`}},j.createElement(r,{width:`100%`,height:200},j.createElement(m,{data:h},j.createElement(u,{dataKey:`name`}),j.createElement(s,null),j.createElement(c,{dataKey:`uv`}),j.createElement(l,{dataKey:`pv`})))),j.createElement(`h2`,null,`Parent container`,` <div style={{transform: scale(${t})}}> ...`),j.createElement(`button`,{type:`button`,onClick:i},`Zoom In`),j.createElement(`button`,{type:`button`,onClick:a},`Zoom Out`),j.createElement(`div`,{style:{transform:`scale(${t})`,transformOrigin:`50% 0`}},j.createElement(r,{width:`100%`,height:200},j.createElement(m,{data:h},j.createElement(u,{dataKey:`name`}),j.createElement(c,{dataKey:`uv`}),j.createElement(l,{dataKey:`pv`}),j.createElement(s,e)))))},description:`This example shows if Tooltip is shown correctly when parent component use transform:scale styling`,args:{...g(_)}},rt=[{category:`A`,value:.2},{category:`B`,value:.3},{category:`C`,value:.5},{category:`D`,value:.6},{category:`E`,value:.7},{category:`F`,value:.4}],it=[{category:`A`,value:null},{category:`B`,value:null},{category:`C`,value:null},{category:`D`,value:.2},{category:`E`,value:.4},{category:`F`,value:.6}],B={render:e=>j.createElement(r,{width:`100%`,height:500},j.createElement(m,{data:rt},j.createElement(u,{dataKey:`category`,type:`category`,allowDuplicatedCategory:!1}),j.createElement(d,{dataKey:`value`}),j.createElement(s,e),j.createElement(ue,{dataKey:`value`}),j.createElement(c,{dataKey:`value`,data:it}))),args:{...g(_)}},V={...F,args:{...g(_),trigger:`click`}},at=({active:e,payload:t})=>j.createElement(`div`,{style:{backgroundColor:`#5b63ffe7`,padding:`10px`,borderRadius:`10px`,boxShadow:`1px 2px 10px -2px #7873ffb1`,visibility:e?`visible`:`hidden`}},t?.map(e=>j.createElement(`p`,{key:e.name,style:{borderStyle:`solid 1px`,fontSize:`13px`,fontWeight:`600`,fontFamily:`sans-serif`,color:`#fff`}},`${e.name} : ${e.value}`))),H={...F,args:{...g(_),content:j.createElement(at,null),trigger:`hover`}},U={render:e=>{let[t,n]=[600,300];return j.createElement(r,{width:`100%`,height:n},j.createElement(m,{width:t,height:n,margin:{top:20,right:20,bottom:20,left:20},data:we(1e3,334058656)},j.createElement(s,e),j.createElement(c,{dataKey:`x`}),j.createElement(c,{dataKey:`y`}),j.createElement(c,{dataKey:`z`})))},args:{...g(_)}},W={render:e=>{let[t,n]=[600,300];return j.createElement(r,{width:`100%`,height:n},j.createElement(m,{width:t,height:n,margin:{top:20,right:20,bottom:20,left:20},data:h},j.createElement(s,e),j.createElement(c,{dataKey:`uv`}),j.createElement(c,{dataKey:`pv`,hide:!0})))},args:{...g(_),includeHidden:!0}},G={render:e=>j.createElement(r,{width:`100%`,height:400},j.createElement(p,{data:h},j.createElement(l,{dataKey:`uv`,fill:`green`}),j.createElement(l,{dataKey:`pv`,fill:`red`}),j.createElement(s,e))),args:{...g(_),shared:!1,defaultIndex:2,active:!0}},K={render:e=>j.createElement(r,{width:`100%`,height:400},j.createElement(_e,{data:h},j.createElement(ae,{dataKey:`uv`,fill:`green`}),j.createElement(ae,{dataKey:`pv`,fill:`red`}),j.createElement(s,e))),args:{...g(_),shared:!1,defaultIndex:2,active:!0}},q={render:e=>j.createElement(f,{width:`100%`,height:50,responsive:!0,data:h},j.createElement(s,e),j.createElement(c,{dataKey:`uv`,fill:`green`}),j.createElement(c,{dataKey:`pv`,fill:`red`}),j.createElement(c,{dataKey:`amt`,fill:`amt`})),args:{...g(_),defaultIndex:2,active:!0}},J={render:e=>{let[t,n]=(0,j.useState)(null);return j.createElement(j.Fragment,null,j.createElement(r,{width:`100%`,height:400},j.createElement(f,{data:h},t&&j.createElement(s,{...e,portal:t}),j.createElement(c,{dataKey:`uv`,fill:`green`}),j.createElement(c,{dataKey:`pv`,fill:`red`}))),j.createElement(`div`,{ref:e=>{t==null&&e!=null&&n(e)}},j.createElement(`p`,null,`Inspect the resulting HTML to see that the Tooltip element is rendered according to the portal ref.`),j.createElement(`p`,null,`You now control the container the Tooltip renders in, as well as style attributes such as width, height, etc. Those can be managed via the Tooltip wrapperStyle prop.`)))},args:{...g(_),wrapperStyle:{width:`25%`,marginLeft:10},defaultIndex:3,active:!0}},ot=[{Triggers:10,date:`Jan 1, 2025`},{Triggers:10,date:`Feb 28, 2025`}],Y={render:e=>{let[,t]=(0,j.useState)(!0);return j.createElement(`div`,null,j.createElement(`div`,{style:{height:2e3,width:300}},j.createElement(`p`,null,`There is a chart here; scroll down`)),j.createElement(`div`,{style:{height:250,width:300}},j.createElement(`button`,{type:`button`,onClick:()=>t(e=>!e)},`set random unused state`),j.createElement(r,null,j.createElement(f,{data:ot,style:{border:`1px solid black`}},j.createElement(s,e),j.createElement(c,{dataKey:`Triggers`})))))},args:{...g(_)}},X={render:e=>{let[,t]=(0,j.useState)(!0);return j.createElement(`div`,null,j.createElement(`div`,{style:{height:2e3,width:300}},j.createElement(`p`,null,`There is a chart here; scroll down`)),j.createElement(`div`,{style:{height:250,width:300}},j.createElement(`button`,{type:`button`,onClick:()=>t(e=>!e)},`set random unused state`),j.createElement(r,null,j.createElement(p,{data:ot,style:{border:`1px solid black`}},j.createElement(l,{dataKey:`Triggers`}),j.createElement(s,e)))))},args:{...g(_),shared:!1}},Z={render:e=>j.createElement(`div`,{style:{display:`grid`,gridTemplateColumns:`auto 1fr`}},j.createElement(`div`,{style:{width:`200px`}}),j.createElement(`div`,{style:{position:`relative`}},j.createElement(p,{width:730,height:250,data:h},j.createElement(se,{strokeDasharray:`3 3`}),j.createElement(u,{dataKey:`name`}),j.createElement(d,null),j.createElement(s,e),j.createElement(ee,null),j.createElement(l,{dataKey:`pv`,fill:`#8884d8`}),j.createElement(l,{dataKey:`uv`,fill:`#82ca9d`})))),args:{...g(_),cursor:!1}},Q={render:e=>j.createElement(r,{width:`100%`,height:400},j.createElement(m,{data:h},j.createElement(u,{dataKey:`name`}),j.createElement(d,null),j.createElement(c,{dataKey:`uv`}),j.createElement(s,e))),args:{...g(_),offset:-50,wrapperStyle:{width:100}}},$={render:e=>{let[t,n]=(0,j.useState)(800);return j.createElement(`div`,null,j.createElement(`p`,null,`Hover the last bar, move the mouse out of the chart, then click "Shrink". The scroll container must not get a horizontal scrollbar. See https://github.com/recharts/recharts/issues/8263`),j.createElement(`button`,{type:`button`,onClick:()=>n(300)},`Shrink`),j.createElement(`button`,{type:`button`,onClick:()=>n(800)},`Grow`),j.createElement(`div`,{"data-testid":`scroll-container`,style:{width:t,overflowX:`auto`,border:`1px solid black`}},j.createElement(p,{responsive:!0,width:`100%`,height:300,data:h},j.createElement(u,{dataKey:`name`}),j.createElement(d,null),j.createElement(s,e),j.createElement(l,{dataKey:`uv`,fill:`#8884d8`}))))},args:{...g(_),isAnimationActive:!1},play:async({canvasElement:e})=>{let t=tt(e),n=t.getByTestId(`scroll-container`),r=n.querySelector(`.recharts-wrapper`),i=n.querySelector(`.recharts-tooltip-wrapper`);if(!(r instanceof HTMLElement)||!(i instanceof HTMLElement))throw Error(`Chart did not render`);let a=r.getBoundingClientRect();N.mouseMove(r,{clientX:a.right-10,clientY:a.top+a.height/2}),await P(()=>M(i).toBeVisible()),N.mouseOut(r,{relatedTarget:e}),await P(()=>M(i).not.toBeVisible()),await et.click(t.getByRole(`button`,{name:`Shrink`})),await P(()=>M(r.getBoundingClientRect().width).toBeLessThan(a.width)),await P(()=>M(n.scrollWidth).toBe(n.clientWidth))}},st=[`ActiveTooltip`,`SettingTooltipIndex`,`LockedByClick`,`CssScaledParent`,`SeparateDataSetsForChart`,`TriggerTooltipByClick`,`CustomContentExample`,`LargeDataArray`,`IncludeHidden`,`SharedTooltipInBarChart`,`SharedTooltipInRadialBarChart`,`TallTooltipInNarrowChart`,`TooltipWithPortal`,`RechartsAlphaTooltipBug5516Repro`,`RechartsAlphaTooltipBug5516ReproButWithItemBasedTooltip`,`RechartsTooltipBug5542Repro`,`TooltipWithNegativeOffset`,`TooltipStaleCoordinateAfterShrinkBug8263Repro`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  ...SimpleTooltipStory,
  args: {
    ...getStoryArgsFromArgsTypesObject(TooltipArgs),
    active: true
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  ...SimpleTooltipStory,
  args: {
    ...getStoryArgsFromArgsTypesObject(TooltipArgs),
    trigger: 'click'
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  ...SimpleTooltipStory,
  args: {
    ...getStoryArgsFromArgsTypesObject(TooltipArgs),
    content: <CustomContent />,
    trigger: 'hover'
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
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source},description:{story:`https://github.com/recharts/recharts/issues/2458

Tooltip that's taller than the chart itself should not clip.
It should instead overflow the chart.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source}}}})))()}ct();export{I as ActiveTooltip,z as CssScaledParent,H as CustomContentExample,W as IncludeHidden,U as LargeDataArray,R as LockedByClick,Y as RechartsAlphaTooltipBug5516Repro,X as RechartsAlphaTooltipBug5516ReproButWithItemBasedTooltip,Z as RechartsTooltipBug5542Repro,B as SeparateDataSetsForChart,L as SettingTooltipIndex,G as SharedTooltipInBarChart,K as SharedTooltipInRadialBarChart,q as TallTooltipInNarrowChart,$ as TooltipStaleCoordinateAfterShrinkBug8263Repro,Q as TooltipWithNegativeOffset,J as TooltipWithPortal,V as TriggerTooltipByClick,st as __namedExportsOrder,nt as default};