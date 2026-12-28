import{R as t}from"./iframe-DY0cab1n.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-DZifQSAg.js";import{Y as s}from"./YAxis-BP-NEMMh.js";import{R as h}from"./zIndexSlice-u6wS7RoV.js";import{L as A}from"./LineChart-z8s5MkOp.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-DPtGo8Pr.js";import{X as f}from"./XAxis-l3egJzT5.js";import{L as E}from"./Legend-C3uBcWgs.js";import{L as i}from"./Line-CiFB2CEd.js";import{T as v}from"./Tooltip-gHWF4mZd.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CxsggmJ9.js";import"./get-DkFe6FfX.js";import"./Label-B6d5tSz2.js";import"./Text-DY_PIRYT.js";import"./ZIndexLayer-Cg8C5_HA.js";import"./index-DOFGIufZ.js";import"./index-3hk24qS7.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-BD9dW03t.js";import"./redux-toolkit.esm-dKkD9Z5R.js";import"./zoomAnimationRegistry-B4s5ATPV.js";import"./renderedTicksSlice-D-RW7Qgb.js";import"./index-DJvkqKrB.js";import"./index-R6Nxc9Ds.js";import"./axisSelectors-BlqDqP4K.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BV3e1D9D.js";import"./tags-1ets24TJ.js";import"./Layer-CsDevnM-.js";import"./types-DiEhtpIb.js";import"./getTicks-BwDyCP0h.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-CAIaUiJ6.js";import"./index-C2_wYHP0.js";import"./fillDefinitions-lGOyA7Ua.js";import"./CartesianChart-7dLs5XKn.js";import"./chartDataContext-BhIvk1Uz.js";import"./CategoricalChart-CVjvgKoX.js";import"./Symbols-inzHy8iT.js";import"./symbol-DUTbga3W.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve--1m9e-ya.js";import"./step-vvJsijkm.js";import"./useAnimationId-CBmBcdVN.js";import"./dataEntryStyles-B4iKC0SC.js";import"./ActivePoints-DTbYeLHl.js";import"./Dot-LEjCj3Cn.js";import"./activeStyles-CgwPzNcT.js";import"./ErrorBarContext-noxEElCD.js";import"./SetGraphicalItem-BXB5q6wi.js";import"./useIsDotOffScreen-Dzr0f1Fa.js";import"./ActiveShapeUtils-CYihIWyy.js";import"./useEffectiveDataKey-lgH-Pndi.js";import"./Cross-DDyd1E4G.js";import"./Rectangle-CY53MLcV.js";import"./util-Dxo8gN5i.js";import"./Sector-rkapLW4r.js";const jt={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},Mt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: (args: Args) => {
    const width = getWidth(args.width);
    return <ResponsiveContainer width="100%" height={500}>
        <LineChart width={600} height={300} data={coordinateWithValueData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis />
          <YAxis {...args} width={width} />
          <Legend />
          <Line dataKey="y" />
          <Tooltip />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(YAxisArgs),
    dataKey: 'pv',
    domain: [0, 300],
    type: 'number',
    allowDataOverflow: true,
    tickMargin: 20,
    angle: 45,
    width: '120',
    label: {
      value: 'The Axis Label',
      position: 'center',
      angle: 90
    }
  }
}`,...(l=(c=o.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};var d,g,u;n.parameters={...n.parameters,docs:{...(d=n.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: (args: Args) => {
    const sampleData = [{
      category: 'Product A',
      value: 400,
      target: 450
    }, {
      category: 'Product B',
      value: 300,
      target: 350
    }, {
      category: 'Product C',
      value: 200,
      target: 250
    }, {
      category: 'Product D',
      value: 278,
      target: 300
    }, {
      category: 'Product E',
      value: 189,
      target: 220
    }];
    return <ResponsiveContainer width="100%" height={500}>
        <LineChart data={sampleData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="category" />
          <YAxis {...args} tick={<CustomYAxisTickWithPadding />} width={100} />
          <Line type="monotone" dataKey="value" stroke="#3498db" name="Actual" />
          <Line type="monotone" dataKey="target" stroke="#e74c3c" strokeDasharray="5 5" name="Target" />
          <Tooltip />
          <Legend />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(YAxisArgs),
    padding: {
      top: 25,
      bottom: 35
    },
    width: 100,
    tickMargin: 10
  }
}`,...(u=(g=n.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};export{o as API,n as YAxisCustomTickWithPadding,Mt as __namedExportsOrder,jt as default};
