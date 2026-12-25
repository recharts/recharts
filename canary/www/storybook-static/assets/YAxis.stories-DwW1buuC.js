import{R as t}from"./iframe-C0RgW427.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-DZifQSAg.js";import{Y as s}from"./YAxis-zVZFXc0c.js";import{R as h}from"./zIndexSlice-CDxFT96B.js";import{L as A}from"./LineChart-D-869pZT.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-D5Eu79Nm.js";import{X as f}from"./XAxis-HeWl-utb.js";import{L as E}from"./Legend-BWvsa8X_.js";import{L as i}from"./Line-4UH2iqHJ.js";import{T as v}from"./Tooltip-Df7MwBqH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bm9EDPrF.js";import"./get-DkFe6FfX.js";import"./Label-q7zZakHd.js";import"./Text-B9VEHgzO.js";import"./ZIndexLayer-GycduJBq.js";import"./index-J38JHZG4.js";import"./index-BEJrFt9k.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C8yAfnrv.js";import"./redux-toolkit.esm-CX7cMtzg.js";import"./axisSelectors-BPs_fBGM.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DODlcWXy.js";import"./tags-1ets24TJ.js";import"./Layer-CMaqN6uA.js";import"./types-2epqA8Gf.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BP1heSxi.js";import"./index-CaHZ8VSp.js";import"./index-DtWG8i4l.js";import"./RechartsWrapper-_XGaZafQ.js";import"./index-9duckaeO.js";import"./fillDefinitions-DNI4gM3d.js";import"./CartesianChart-BSMK4rjf.js";import"./chartDataContext-GTrDyuVZ.js";import"./CategoricalChart-DRp3tvbW.js";import"./Symbols-DXIUVT2i.js";import"./symbol-CemGHbzk.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-DoBAHQ3_.js";import"./dataEntryStyles-DFlupJa-.js";import"./Curve-D-QKRAyl.js";import"./step-BtH6EWzr.js";import"./useAnimationId-BXEBwY9z.js";import"./ActivePoints-DCXE1CY9.js";import"./Dot-4c3k0KJ5.js";import"./activeStyles-DtBJDYEF.js";import"./ErrorBarContext-90NCsIn-.js";import"./SetGraphicalItem-DilKp3fX.js";import"./ActiveShapeUtils-CB2Yi_0P.js";import"./useEffectiveDataKey-6UU6eLtC.js";import"./Cross-4_Uixb3-.js";import"./Rectangle-F67WZ61e.js";import"./util-Dxo8gN5i.js";import"./Sector-GRGVumui.js";const St={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},Wt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
