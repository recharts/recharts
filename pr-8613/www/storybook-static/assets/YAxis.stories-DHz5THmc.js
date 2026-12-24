import{R as t}from"./iframe-B-4lIUrX.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-DZifQSAg.js";import{Y as s}from"./YAxis-ByGHuqL9.js";import{R as h}from"./zIndexSlice-M3abd5QA.js";import{L as A}from"./LineChart-D9Iz_eNp.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-y0dVWwzX.js";import{X as f}from"./XAxis-DlOj5n5D.js";import{L as E}from"./Legend-DXX0rrv4.js";import{L as i}from"./Line-D1s3ZQQB.js";import{T as v}from"./Tooltip-nOn3PWJH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-6xMyq9DV.js";import"./get-DkFe6FfX.js";import"./Label-_bk5rHho.js";import"./Text-CpGl_oOM.js";import"./ZIndexLayer-CnoJRpAl.js";import"./index-D5lg4aPn.js";import"./index-DDweXulz.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BGXI3EQU.js";import"./redux-toolkit.esm-Dd4fRZRk.js";import"./axisSelectors-CfC0eKom.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-B43_A_rf.js";import"./tags-1ets24TJ.js";import"./Layer-0PaCePYi.js";import"./types-C6eHMWrO.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DHoG2SEW.js";import"./index-DMQkhi2g.js";import"./index-Ds9bTVCl.js";import"./RechartsWrapper-C6bUg9Wi.js";import"./index--0jv5TQJ.js";import"./fillDefinitions-Ba8Eezka.js";import"./CartesianChart-Boc3hsoe.js";import"./chartDataContext-BiBaMssL.js";import"./CategoricalChart-Bi2IhGDQ.js";import"./Symbols-ruvq7Dd4.js";import"./symbol-C2nsMsV3.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-DW1O3LE6.js";import"./dataEntryStyles-z7w60sx5.js";import"./Curve-C8eq7SFx.js";import"./step-B9nJPSv5.js";import"./useAnimationId-C_ZVV1jx.js";import"./ActivePoints-Cnrv2fD1.js";import"./Dot-DXWSv9Fu.js";import"./activeStyles-CYHXuh49.js";import"./ErrorBarContext-DAGpRBB3.js";import"./SetGraphicalItem-BzDkjmK2.js";import"./ActiveShapeUtils-DVoMolNB.js";import"./useEffectiveDataKey-bOGLaZ_Q.js";import"./Cross-vtouWMHi.js";import"./Rectangle-DMracUUN.js";import"./util-Dxo8gN5i.js";import"./Sector-Cs_FpMzn.js";const St={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},Wt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
}`,...(u=(g=n.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};export{o as API,n as YAxisCustomTickWithPadding,Wt as __namedExportsOrder,St as default};
