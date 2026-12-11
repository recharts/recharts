import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./react-Cy3i2hGB.js";import{n as r,t as i}from"./Rectangle-Cx9eC_PF.js";var a;function o(){return(o=t((()=>{a={animationBegin:{control:{type:`number`},table:{type:{summary:`number`},category:`Animation`,defaultValue:{summary:`0`}},defaultValue:0},animationDuration:{control:{type:`number`},table:{type:{summary:`number`},category:`Animation`,defaultValue:{summary:`1500`}},defaultValue:1500},animationEasing:{table:{type:{summary:'"ease" | "ease-in" | "ease-in-out" | "ease-out" | "linear" | "spring" | EasingFunction | `cubic-bezier(${number},${number},${number},${number})`'},category:`Animation`,defaultValue:{summary:`ease`}},defaultValue:`ease`},className:{control:{type:`text`},table:{type:{summary:`string`},category:`Style`}},fill:{description:`The fill of the rectangle. Either a color string, or a {@link RechartsFill} object with an SVG definition,
such as a pattern or a gradient. Recharts renders the definition with a unique ID.
Set the \`color\` of the fill object: there is no theme color to fall back to.`,control:{type:`color`},table:{type:{summary:`RechartsFill | string`},category:`Style`}},height:{description:`Height of the rectangle in pixels.`,table:{type:{summary:`number | string`},category:`General`,defaultValue:{summary:`0`}},defaultValue:0},isAnimationActive:{control:{type:`boolean`},table:{type:{summary:`boolean`},category:`Animation`,defaultValue:{summary:`false`}},defaultValue:!1},isUpdateAnimationActive:{control:{type:`boolean`},table:{type:{summary:`boolean`},category:`Animation`,defaultValue:{summary:`false`}},defaultValue:!1},onClick:{description:`The customized event handler of click on the rectangle`,table:{type:{summary:`React.MouseEventHandler<T>`},category:`Events`}},onMouseDown:{description:`The customized event handler of mousedown on the rectangle`,table:{type:{summary:`React.MouseEventHandler<T>`},category:`Events`}},onMouseEnter:{description:`The customized event handler of mouseenter on the rectangle`,table:{type:{summary:`React.MouseEventHandler<T>`},category:`Events`}},onMouseLeave:{description:`The customized event handler of mouseleave on the rectangle`,table:{type:{summary:`React.MouseEventHandler<T>`},category:`Events`}},onMouseMove:{description:`The customized event handler of mousemove on the rectangle`,table:{type:{summary:`React.MouseEventHandler<T>`},category:`Events`}},onMouseOut:{description:`The customized event handler of mouseout on the rectangle`,table:{type:{summary:`React.MouseEventHandler<T>`},category:`Events`}},onMouseOver:{description:`The customized event handler of mouseover on the rectangle`,table:{type:{summary:`React.MouseEventHandler<T>`},category:`Events`}},onMouseUp:{description:`The customized event handler of mouseup on the rectangle`,table:{type:{summary:`React.MouseEventHandler<T>`},category:`Events`}},radius:{description:`The radius of corners.

If you provide a single number, it applies to all four corners.
If you provide an array of four numbers, they apply to top-left, top-right, bottom-right, bottom-left corners respectively.`,table:{type:{summary:`[number, number, number, number] | number`},category:`General`,defaultValue:{summary:`0`}},defaultValue:0},width:{description:`Width of the rectangle in pixels.`,table:{type:{summary:`number | string`},category:`General`,defaultValue:{summary:`0`}},defaultValue:0},x:{description:`The x-coordinate of top left point of the rectangle.`,table:{type:{summary:`number | string`},category:`General`,defaultValue:{summary:`0`}},defaultValue:0},y:{description:`The y-coordinate of top left point of the rectangle.`,table:{type:{summary:`number | string`},category:`General`,defaultValue:{summary:`0`}},defaultValue:0}}})))()}var s,c,l,u;function d(){return(d=t((()=>{s=e(n()),r(),o(),c={component:i,argTypes:a},l={render:e=>s.createElement(`svg`,{height:`100%`,width:`100%`},s.createElement(i,e)),args:{radius:7,x:10,y:10,height:200,width:300,stroke:`#000`,strokeWidth:5,fill:`#67ba67`,isAnimationActive:!0,isUpdateAnimationActive:!0,animationBegin:0,animationDuration:1500}},u=[`API`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: (args: Record<string, any>) => {
    return <svg height="100%" width="100%">
        <Rectangle {...args} />
      </svg>;
  },
  args: {
    radius: 7,
    x: 10,
    y: 10,
    height: 200,
    width: 300,
    stroke: '#000',
    strokeWidth: 5,
    fill: '#67ba67',
    isAnimationActive: true,
    isUpdateAnimationActive: true,
    animationBegin: 0,
    animationDuration: 1500
  }
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as API,u as __namedExportsOrder,c as default};